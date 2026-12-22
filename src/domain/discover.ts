import { chooseProduct, costOf, needsFor, type Cost } from "./cost";
import { healthOf, type Health, type HealthLabel } from "./health";
import { isValidOffer } from "./offers";
import { DEFAULT_SERVINGS, MAX_SERVINGS } from "./servings";
import type { Catalog, Meal, Offer, Product, Recipe } from "./types";

const CLOSEST_SHOWN = 3;

export interface RecipeSummary {
  recipe: Recipe;
  health: Health;
  cost: Cost;
}

export const SORTS = ["cheapest", "healthiest", "quickest"] as const;
export type Sort = (typeof SORTS)[number];

export interface Filters {
  health?: HealthLabel;
  meal?: Meal;
  /** Tetri. */
  maxPrice?: number;
  maxMinutes?: number;
}

export interface Discount {
  product: Product;
  offer: Offer;
  percent: number;
  /** The servings at which this offer is the cheapest one to buy. */
  recipes: { recipe: Recipe; servings: number }[];
}

export function summarize(recipes: Recipe[], catalog: Catalog, today: string, servings = DEFAULT_SERVINGS): RecipeSummary[] {
  return recipes.map((recipe) => ({
    recipe,
    health: healthOf(recipe, catalog.ingredients),
    cost: costOf(needsFor(recipe, servings, catalog), catalog, today),
  }));
}

export const isComplete = ({ cost }: RecipeSummary): boolean => cost.missing.length === 0;

const ORDER: Record<Sort, (a: RecipeSummary, b: RecipeSummary) => number> = {
  cheapest: (a, b) => a.cost.pay - b.cost.pay,
  healthiest: (a, b) => a.health.points - b.health.points || a.cost.pay - b.cost.pay,
  quickest: (a, b) => a.recipe.minutes - b.recipe.minutes || a.cost.pay - b.cost.pay,
};

/** Recipes with a missing price always come last, because their total is not the whole cost. */
export const sortRecipes = (all: RecipeSummary[], sort: Sort): RecipeSummary[] =>
  [...all].sort((a, b) => Number(isComplete(b)) - Number(isComplete(a)) || ORDER[sort](a, b));

export const filterRecipes = (all: RecipeSummary[], { health, meal, maxPrice, maxMinutes }: Filters): RecipeSummary[] =>
  all.filter((summary) =>
    (!health || summary.health.label === health) &&
    (!meal || summary.recipe.meal === meal) &&
    (maxPrice === undefined || (isComplete(summary) && summary.cost.pay <= maxPrice)) &&
    (maxMinutes === undefined || summary.recipe.minutes <= maxMinutes));

/** Only complete recipes count, because a missing price could break the budget. */
export function withinBudget(all: RecipeSummary[], budget: number): { fits: RecipeSummary[]; closest: { summary: RecipeSummary; short: number }[] } {
  const priced = sortRecipes(all.filter(isComplete), "cheapest");
  const fits = priced.filter(({ cost }) => cost.pay <= budget);
  if (fits.length > 0) return { fits, closest: [] };
  return { fits, closest: priced.slice(0, CLOSEST_SHOWN).map((summary) => ({ summary, short: summary.cost.pay - budget })) };
}

/** Ingredients a recipe has to pay for, so not water, small basics or optional extras. */
export const boughtIds = (recipe: Recipe, catalog: Catalog): string[] =>
  needsFor(recipe, recipe.servings, catalog).filter((need) => need.kind === "buy").map((need) => need.ingredientId);

/** The smallest size, from the usual one up, at which a recipe buys exactly this offer. */
function servingsBuying(recipe: Recipe, { productId, storeId }: Offer, ids: ReadonlySet<string>, catalog: Catalog, today: string): number | null {
  for (let servings = DEFAULT_SERVINGS; servings <= MAX_SERVINGS; servings++) {
    const buys = needsFor(recipe, servings, catalog).some(({ kind, ingredientId, amount }) => {
      if (kind !== "buy" || !ids.has(ingredientId)) return false;
      const offer = chooseProduct(ingredientId, amount, catalog, today)?.offer;
      return offer?.productId === productId && offer.storeId === storeId;
    });
    if (buys) return servings;
  }
  return null;
}

/** Each reduced product once, at its biggest discount, with the recipes that buy it. */
export function discountedProducts(recipes: Recipe[], catalog: Catalog, today: string): Discount[] {
  return catalog.products
    .flatMap((product) => {
      const [best] = catalog.offers
        .flatMap((offer) => {
          if (offer.productId !== product.id || !offer.oldPrice || !isValidOffer(offer, today)) return [];
          const percent = Math.round((1 - offer.price / offer.oldPrice) * 100);
          return percent > 0 ? [{ offer, percent }] : [];
        })
        .sort((a, b) => b.percent - a.percent || a.offer.price - b.offer.price);
      if (!best) return [];
      const matched = new Set(catalog.matches.filter((m) => m.productId === product.id && m.status === "approved").map((m) => m.ingredientId));
      const using = recipes.flatMap((recipe) => {
        const servings = servingsBuying(recipe, best.offer, matched, catalog, today);
        return servings === null ? [] : [{ recipe, servings }];
      });
      return using.length > 0 ? [{ product, ...best, recipes: using }] : [];
    })
    .sort((a, b) => b.percent - a.percent || a.product.id.localeCompare(b.product.id));
}

/** Recipes that use some of the food at home, by what is still to be paid. */
export function fromHome(recipes: Recipe[], owned: ReadonlySet<string>, catalog: Catalog, today: string): RecipeSummary[] {
  const useful = recipes.filter((recipe) => boughtIds(recipe, catalog).some((id) => owned.has(id)));
  const summaries = useful.map((recipe) => ({
    recipe,
    health: healthOf(recipe, catalog.ingredients),
    cost: costOf(needsFor(recipe, DEFAULT_SERVINGS, catalog, owned), catalog, today),
  }));
  return sortRecipes(summaries, "cheapest");
}
