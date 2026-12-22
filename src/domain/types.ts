export const LANGS = ["ka", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Text = Record<Lang, string>;

export const UNITS = ["g", "ml", "pc"] as const;
export type Unit = (typeof UNITS)[number];

export const MEALS = ["breakfast", "soup", "main", "salad", "snack", "dessert"] as const;
export type Meal = (typeof MEALS)[number];

/** Grams per 100 g of food, except `kcal`. */
export interface Nutrition {
  kcal: number;
  protein: number;
  fat: number;
  saturated: number;
  sugar: number;
  salt: number;
}

export interface Ingredient {
  id: string;
  name: Text;
  unit: Unit;
  /** Weight of one base unit: 1 for grams, density for ml, weight of one piece for pc. */
  gramsPerUnit: number;
  nutrition: Nutrition;
  source: string;
  /** Left out of the price when a recipe uses only a little of it. */
  basic: boolean;
  water?: true;
  /** Vegetable, fruit, bean or fresh herb. Potatoes and juice do not count. */
  plant?: true;
}

export interface RecipeIngredient {
  ingredientId: string;
  /** In the ingredient's base unit, for the recipe's own number of servings. */
  amount: number;
  optional?: true;
  /** Share actually eaten, for frying oil that mostly stays in the pan. */
  eatenShare?: number;
}

export interface Photo {
  src: string;
  author: string;
  license: string;
  licenseUrl: string;
  url: string;
}

export interface Recipe {
  id: string;
  name: Text;
  description: Text;
  steps: Text[];
  photo?: Photo;
  minutes: number;
  servings: number;
  meal: Meal;
  status: "draft" | "approved";
  ingredients: RecipeIngredient[];
}

export type StoreId = "a" | "b" | "c" | "nabiji" | "agrohub" | "europroduct";

export interface Store {
  id: StoreId;
  name: Text;
  /** Invented for testing. Demo and real stores are never in one catalog. */
  demo: boolean;
}

export interface Product {
  id: string;
  name: Text;
  /** What the store itself calls it, so a shopper can find it. */
  shopName?: string;
  /** Pack size, or for food sold by weight the amount the price is for. */
  packSize: number;
  unit: Unit;
  soldBy: "pack" | "weight";
}

/** Prices are whole tetri. Dates are YYYY-MM-DD in Tbilisi. */
export interface Offer {
  productId: string;
  storeId: StoreId;
  price: number;
  oldPrice?: number;
  seenOn: string;
  endsOn?: string;
  url?: string;
}

export interface Match {
  productId: string;
  ingredientId: string;
  status: "suggested" | "approved" | "rejected";
}

export interface Catalog {
  ingredients: Ingredient[];
  stores: Store[];
  products: Product[];
  offers: Offer[];
  matches: Match[];
}
