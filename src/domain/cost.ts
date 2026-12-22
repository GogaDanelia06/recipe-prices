import { isValidOffer } from "./offers";
import type { Catalog, Offer, Product, Recipe } from "./types";

/** Up to this many grams or millilitres per recipe, a basic is assumed to be at home. */
const BASIC_LIMIT = 30;
/** Stops 500 / 500 from becoming two packs through floating point error. */
const EPSILON = 1e-9;

export interface Need {
  ingredientId: string;
  amount: number;
  kind: "buy" | "basic" | "optional" | "owned";
}

export interface Choice {
  product: Product;
  offer: Offer;
  /** Null when the food is sold by weight. */
  packs: number | null;
  pay: number;
  used: number;
}

export interface CostLine {
  need: Need;
  choice: Choice | null;
}

export interface Cost {
  lines: CostLine[];
  pay: number;
  used: number;
  /** Ingredients that must be bought but have no valid offer. */
  missing: string[];
}

export function needsFor(recipe: Recipe, servings: number, catalog: Catalog, owned: ReadonlySet<string> = new Set()): Need[] {
  const known = new Map(catalog.ingredients.map((i) => [i.id, i]));
  return recipe.ingredients.flatMap(({ ingredientId, amount, optional }) => {
    const ingredient = known.get(ingredientId);
    if (ingredient?.water) return [];
    const isBasic = ingredient?.basic && amount <= BASIC_LIMIT;
    const kind = owned.has(ingredientId) ? "owned" : optional ? "optional" : isBasic ? "basic" : "buy";
    return [{ ingredientId, amount: (amount * servings) / recipe.servings, kind } satisfies Need];
  });
}

/** Water is free, so it is never a need, but the method still depends on its amount. */
export function waterFor(recipe: Recipe, servings: number, catalog: Catalog): number {
  const water = new Set(catalog.ingredients.filter((i) => i.water).map((i) => i.id));
  const amount = recipe.ingredients.reduce((sum, i) => sum + (water.has(i.ingredientId) ? i.amount : 0), 0);
  return (amount * servings) / recipe.servings;
}

function priceFor(product: Product, offer: Offer, amount: number): Choice {
  const share = amount / product.packSize;
  const used = Math.round(share * offer.price);
  if (product.soldBy === "weight") return { product, offer, packs: null, pay: used, used };
  const packs = Math.ceil(share - EPSILON);
  return { product, offer, packs, pay: packs * offer.price, used };
}

/** What the same purchase cost before the discount. */
export const oldPayOf = ({ offer, pay }: Choice): number | null =>
  offer.oldPrice ? Math.round((pay / offer.price) * offer.oldPrice) : null;

const unitPrice = ({ product, offer }: Choice) => offer.price / product.packSize;

/** The offer that costs least at the till for this amount. */
export function chooseProduct(ingredientId: string, amount: number, catalog: Catalog, today: string): Choice | null {
  const allowed = new Set(
    catalog.matches.filter((m) => m.ingredientId === ingredientId && m.status === "approved").map((m) => m.productId),
  );
  const products = new Map(catalog.products.filter((p) => allowed.has(p.id)).map((p) => [p.id, p]));
  const choices = catalog.offers.flatMap((offer) => {
    const product = products.get(offer.productId);
    return product && isValidOffer(offer, today) ? [priceFor(product, offer, amount)] : [];
  });
  // The last comparisons only keep the answer stable between visits.
  choices.sort((a, b) =>
    a.pay - b.pay || unitPrice(a) - unitPrice(b) || a.product.id.localeCompare(b.product.id) || a.offer.storeId.localeCompare(b.offer.storeId));
  return choices[0] ?? null;
}

export function costOf(needs: Need[], catalog: Catalog, today: string, includeBasics = false): Cost {
  const lines = needs.map((need) => ({ need, choice: chooseProduct(need.ingredientId, need.amount, catalog, today) }));
  const charged = lines.filter(({ need }) => need.kind === "buy" || (includeBasics && need.kind === "basic"));
  return {
    lines,
    pay: charged.reduce((sum, { choice }) => sum + (choice?.pay ?? 0), 0),
    used: charged.reduce((sum, { choice }) => sum + (choice?.used ?? 0), 0),
    missing: charged.filter(({ choice }) => !choice).map(({ need }) => need.ingredientId),
  };
}
