import { z } from "zod";
import { MEALS, UNITS, type Catalog, type Recipe } from "@/domain/types";

const filled = z.string().trim().min(1);
const text = z.object({ ka: filled, en: filled });
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const positive = z.number().positive();
const share = z.number().min(0).max(100);

const ingredientSchema = z.object({
  id: filled, name: text, unit: z.enum(UNITS), gramsPerUnit: positive, source: filled, basic: z.boolean(),
  nutrition: z.object({ kcal: z.number().min(0).max(905), protein: share, fat: share, saturated: share, sugar: share, salt: share }),
});
const productSchema = z.object({ id: filled, name: text, packSize: positive, unit: z.enum(UNITS), soldBy: z.enum(["pack", "weight"]) });
const offerSchema = z
  .object({ price: z.int().positive(), oldPrice: z.int().positive().optional(), seenOn: day, endsOn: day.optional() })
  .refine((o) => o.oldPrice === undefined || o.oldPrice > o.price, "old price must be above the price");
const recipeSchema = z.object({
  id: filled, name: text, description: text, steps: z.array(text).min(1), minutes: z.int().positive(), servings: z.int().positive(),
  meal: z.enum(MEALS), status: z.enum(["draft", "approved"]),
  photo: z.object({ src: filled, author: filled, license: filled, licenseUrl: z.url(), url: z.url() }).optional(),
  ingredients: z.array(z.object({ ingredientId: filled, amount: positive, eatenShare: z.number().positive().max(1).optional() })).min(1),
});

function shapeProblems<T>(kind: string, schema: z.ZodType, items: T[], idOf: (item: T) => string): string[] {
  return items.flatMap((item) => {
    const result = schema.safeParse(item);
    if (result.success) return [];
    return result.error.issues.map((issue) => `${kind} ${idOf(item)}: ${issue.path.join(".")} ${issue.message}`);
  });
}

function duplicates(kind: string, ids: string[]): string[] {
  return [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))].map((id) => `${kind} ${id}: id is used twice`);
}

/** Returns every problem found; an empty list means the data is safe to use. */
export function validateData(catalog: Catalog, recipes: Recipe[]): string[] {
  const ingredients = new Map(catalog.ingredients.map((i) => [i.id, i]));
  const products = new Map(catalog.products.map((p) => [p.id, p]));
  const stores = new Set(catalog.stores.map((s) => s.id));

  const problems = [
    ...shapeProblems("ingredient", ingredientSchema, catalog.ingredients, (i) => i.id),
    ...shapeProblems("product", productSchema, catalog.products, (p) => p.id),
    ...shapeProblems("offer", offerSchema, catalog.offers, (o) => o.productId),
    ...shapeProblems("recipe", recipeSchema, recipes, (r) => r.id),
    ...duplicates("ingredient", catalog.ingredients.map((i) => i.id)),
    ...duplicates("product", catalog.products.map((p) => p.id)),
    ...duplicates("recipe", recipes.map((r) => r.id)),
  ];

  for (const { productId, storeId } of catalog.offers) {
    if (!products.has(productId)) problems.push(`offer ${productId}: unknown product`);
    if (!stores.has(storeId)) problems.push(`offer ${productId}: unknown store ${storeId}`);
  }
  for (const { productId, ingredientId } of catalog.matches) {
    const product = products.get(productId);
    const ingredient = ingredients.get(ingredientId);
    if (!product) problems.push(`match ${productId}: unknown product`);
    if (!ingredient) problems.push(`match ${productId}: unknown ingredient ${ingredientId}`);
    if (product && ingredient && product.unit !== ingredient.unit) {
      problems.push(`match ${productId}: sold in ${product.unit} but ${ingredientId} is measured in ${ingredient.unit}`);
    }
  }
  for (const recipe of recipes) {
    for (const { ingredientId } of recipe.ingredients) {
      if (!ingredients.has(ingredientId)) problems.push(`recipe ${recipe.id}: unknown ingredient ${ingredientId}`);
    }
    problems.push(...duplicates(`recipe ${recipe.id} ingredient`, recipe.ingredients.map((i) => i.ingredientId)));
  }
  return problems;
}
