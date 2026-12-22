import type { Meal, Recipe, RecipeIngredient, Text } from "@/domain/types";
import { photos } from "../photos";

type Row = [ingredientId: string, amount: number, extra?: Pick<RecipeIngredient, "optional" | "eatenShare">];

interface Draft {
  id: string;
  /** Set only after the owner has approved the recipe in docs/recipe-review.md. */
  approved?: true;
  name: [ka: string, en: string];
  about: [ka: string, en: string];
  minutes: number;
  servings: number;
  ingredients: Row[];
  steps: [ka: string, en: string][];
}

const text = ([ka, en]: [string, string]): Text => ({ ka, en });

/** A recipe is a draft until the owner approves it. */
export const draft = (meal: Meal, { id, approved, name, about, minutes, servings, ingredients, steps }: Draft): Recipe => ({
  id, meal, minutes, servings, photo: photos[id], status: approved ? "approved" : "draft",
  name: text(name),
  description: text(about),
  steps: steps.map(text),
  ingredients: ingredients.map(([ingredientId, amount, extra]) => ({ ingredientId, amount, ...extra })),
});
