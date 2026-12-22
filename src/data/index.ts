import { tbilisiDate } from "@/domain/offers";
import type { Catalog, Recipe } from "@/domain/types";
import { ingredients } from "./ingredients";
import { demoOffers } from "./offers";
import { matches, products, stores } from "./products";
import { realMatches, realOffers, realProducts, realStores } from "./real";
import { breakfast } from "./recipes/breakfast";
import { dessert } from "./recipes/dessert";
import { main } from "./recipes/main";
import { salad } from "./recipes/salad";
import { snack } from "./recipes/snack";
import { soup } from "./recipes/soup";

/** The test version shows drafts so the owner can review them; the public site must not. */
const SHOW_DRAFTS = true;

export const demoCatalog = (today: string): Catalog => ({ ingredients, stores, products, matches, offers: demoOffers(today) });
export const realCatalog: Catalog = { ingredients, stores: realStores, products: realProducts, matches: realMatches, offers: realOffers };

const allRecipes: Recipe[] = [...breakfast, ...soup, ...main, ...salad, ...snack, ...dessert];

// These are async so that a database can replace the files without changing any page.
export async function getCatalog(now = new Date()): Promise<Catalog> {
  return process.env.DEMO_PRICES === "1" ? demoCatalog(tbilisiDate(now)) : realCatalog;
}

export async function getRecipes(): Promise<Recipe[]> {
  return allRecipes.filter((recipe) => SHOW_DRAFTS || recipe.status === "approved");
}

export async function getRecipe(id: string): Promise<Recipe | null> {
  return (await getRecipes()).find((recipe) => recipe.id === id) ?? null;
}

/** A smaller catalog to send to the browser. */
export function catalogFor(catalog: Catalog, ingredientIds: string[]): Catalog {
  const wanted = new Set(ingredientIds);
  const matches = catalog.matches.filter((m) => wanted.has(m.ingredientId));
  const productIds = new Set(matches.map((m) => m.productId));
  return {
    stores: catalog.stores,
    matches,
    ingredients: catalog.ingredients.filter((i) => wanted.has(i.id)),
    products: catalog.products.filter((p) => productIds.has(p.id)),
    offers: catalog.offers.filter((o) => productIds.has(o.productId)),
  };
}
