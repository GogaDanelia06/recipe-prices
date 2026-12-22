import type { Meal, Recipe, RecipeIngredient, Text } from "@/domain/types";

type Row = [ingredientId: string, amount: number, extra?: Pick<RecipeIngredient, "optional" | "eatenShare">];

interface Draft {
  id: string;
  name: [ka: string, en: string];
  about: [ka: string, en: string];
  minutes: number;
  servings: number;
  ingredients: Row[];
  steps: [ka: string, en: string][];
}

const text = ([ka, en]: [string, string]): Text => ({ ka, en });

/** Every recipe starts as a draft; the owner changes that after checking it. */
export const draft = (meal: Meal, { id, name, about, minutes, servings, ingredients, steps }: Draft): Recipe => ({
  id, meal, minutes, servings, status: "draft",
  name: text(name),
  description: text(about),
  steps: steps.map(text),
  ingredients: ingredients.map(([ingredientId, amount, extra]) => ({ ingredientId, amount, ...extra })),
});
