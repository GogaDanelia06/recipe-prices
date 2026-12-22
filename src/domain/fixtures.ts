import type { Catalog, Ingredient, Offer, Product, Recipe } from "./types";

/** Small, valid data shared by the domain tests. */
export const TODAY = "2026-12-22";

const nutrition = { kcal: 100, protein: 10, fat: 2, saturated: 1, sugar: 1, salt: 0.1 };

export const ingredient = (id: string, extra: Partial<Ingredient> = {}): Ingredient => ({
  id, name: { ka: `${id} ქა`, en: id }, unit: "g", gramsPerUnit: 1, nutrition, source: "Label: test", basic: false, ...extra,
});

export const product = (id: string, packSize: number, extra: Partial<Product> = {}): Product => ({
  id, name: { ka: `${id} ქა`, en: id }, packSize, unit: "g", soldBy: "pack", ...extra,
});

export const offer = (productId: string, price: number, extra: Partial<Offer> = {}): Offer => ({
  productId, storeId: "a", price, seenOn: TODAY, ...extra,
});

export function makeCatalog(): Catalog {
  return {
    ingredients: [
      ingredient("chicken"),
      ingredient("egg", { unit: "pc", gramsPerUnit: 50 }),
      ingredient("oil", { unit: "ml", gramsPerUnit: 0.92, basic: true }),
      ingredient("salt", { basic: true }),
      ingredient("water", { unit: "ml", basic: true, water: true }),
    ],
    stores: [
      { id: "a", name: { ka: "დემო მაღაზია A", en: "Demo store A" }, demo: true },
      { id: "b", name: { ka: "დემო მაღაზია B", en: "Demo store B" }, demo: true },
      { id: "c", name: { ka: "დემო მაღაზია C", en: "Demo store C" }, demo: true },
    ],
    products: [
      product("chicken-500", 500),
      product("egg-1", 1, { unit: "pc" }),
      product("oil-1l", 1000, { unit: "ml" }),
      product("salt-1kg", 1000),
    ],
    offers: [offer("chicken-500", 400), offer("egg-1", 45), offer("oil-1l", 600, { storeId: "b" }), offer("salt-1kg", 100, { storeId: "b" })],
    matches: [
      { productId: "chicken-500", ingredientId: "chicken", status: "approved" },
      { productId: "egg-1", ingredientId: "egg", status: "approved" },
      { productId: "oil-1l", ingredientId: "oil", status: "approved" },
      { productId: "salt-1kg", ingredientId: "salt", status: "approved" },
    ],
  };
}

export const makeRecipe = (extra: Partial<Recipe> = {}): Recipe => ({
  id: "test-dish",
  name: { ka: "კერძი", en: "Dish" },
  description: { ka: "აღწერა", en: "Description" },
  steps: [{ ka: "მოამზადე", en: "Cook" }],
  minutes: 20,
  servings: 2,
  meal: "main",
  status: "draft",
  ingredients: [{ ingredientId: "chicken", amount: 300 }],
  ...extra,
});
