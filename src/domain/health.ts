import type { Ingredient, Nutrition, Recipe } from "./types";

export type HealthLabel = "healthy" | "normal" | "junk";

export interface HealthReason {
  id: "fat" | "saturated" | "sugar" | "salt" | "calories" | "protein" | "plants" | "fried";
  points: number;
  /** Amount per serving: grams, kcal for calories, or percent of the dish for plants. */
  value: number;
}

export interface Health {
  label: HealthLabel;
  points: number;
  perServing: Nutrition;
  per100: Nutrition;
  reasons: HealthReason[];
}

/** UK front-of-pack limits: low and high per 100 g, and high per serving over 100 g. */
const LIMITS = {
  fat: { low: 3, high: 17.5, serving: 21 },
  saturated: { low: 1.5, high: 5, serving: 6 },
  sugar: { low: 5, high: 22.5, serving: 27 },
  salt: { low: 0.3, high: 1.5, serving: 1.8 },
} as const;
const NUTRIENTS = ["fat", "saturated", "sugar", "salt"] as const;
const BIG_SERVING_GRAMS = 100;
const MANY_CALORIES = 800;
const PROTEIN_SHARE = 0.2;
const KCAL_PER_PROTEIN_GRAM = 4;

const PLANT_SHARE = 0.5;

interface Traits {
  /** Share of the dish's weight that is vegetables, fruit or beans. */
  plantShare?: number;
  deepFried?: boolean;
}

function labelFor(points: number, highSugar: boolean): HealthLabel {
  if (points >= 6) return "junk";
  return points <= 2 && !highSugar ? "healthy" : "normal";
}

export function healthFromTotals(per100: Nutrition, perServing: Nutrition, servingGrams: number, { plantShare = 0, deepFried = false }: Traits = {}): Health {
  const reasons: HealthReason[] = NUTRIENTS.map((id) => {
    const { low, high, serving } = LIMITS[id];
    const tooMuch = per100[id] > high || (servingGrams > BIG_SERVING_GRAMS && perServing[id] > serving);
    return { id, points: tooMuch ? 2 : per100[id] > low ? 1 : 0, value: perServing[id] };
  });
  const richInProtein = perServing.kcal > 0 && (perServing.protein * KCAL_PER_PROTEIN_GRAM) / perServing.kcal >= PROTEIN_SHARE;
  reasons.push(
    { id: "calories", points: perServing.kcal > MANY_CALORIES ? 1 : 0, value: perServing.kcal },
    { id: "protein", points: richInProtein ? -1 : 0, value: perServing.protein },
    { id: "plants", points: plantShare >= PLANT_SHARE ? -1 : 0, value: Math.round(plantShare * 100) },
    { id: "fried", points: deepFried ? 2 : 0, value: perServing.fat },
  );
  const highSugar = reasons.some((r) => r.id === "sugar" && r.points === 2);
  const points = reasons.reduce((sum, reason) => sum + reason.points, 0);
  return { label: labelFor(points, highSugar), points, perServing, per100, reasons: reasons.filter((r) => r.points !== 0) };
}

const scale = (n: Nutrition, by: number): Nutrition => ({
  kcal: n.kcal * by, protein: n.protein * by, fat: n.fat * by, saturated: n.saturated * by, sugar: n.sugar * by, salt: n.salt * by,
});
const add = (a: Nutrition, b: Nutrition): Nutrition => ({
  kcal: a.kcal + b.kcal, protein: a.protein + b.protein, fat: a.fat + b.fat,
  saturated: a.saturated + b.saturated, sugar: a.sugar + b.sugar, salt: a.salt + b.salt,
});

/** Works from raw ingredients, without added water or optional extras. */
export function healthOf(recipe: Recipe, ingredients: Ingredient[]): Health {
  const known = new Map(ingredients.map((i) => [i.id, i]));
  let total: Nutrition = { kcal: 0, protein: 0, fat: 0, saturated: 0, sugar: 0, salt: 0 };
  let grams = 0;
  let plantGrams = 0;
  let deepFried = false;
  for (const { ingredientId, amount, optional, eatenShare = 1 } of recipe.ingredients) {
    const ingredient = known.get(ingredientId);
    if (!ingredient || ingredient.water || optional) continue;
    const eaten = amount * ingredient.gramsPerUnit * eatenShare;
    grams += eaten;
    if (ingredient.plant) plantGrams += eaten;
    // A liquid that is only partly eaten is frying oil; for solids it is bones.
    if (ingredient.unit === "ml" && eatenShare < 1) deepFried = true;
    total = add(total, scale(ingredient.nutrition, eaten / 100));
  }
  return healthFromTotals(scale(total, grams ? 100 / grams : 0), scale(total, 1 / recipe.servings), grams / recipe.servings, {
    plantShare: grams ? plantGrams / grams : 0,
    deepFried,
  });
}
