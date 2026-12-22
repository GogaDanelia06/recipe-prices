import { costOf, needsFor, type Cost } from "./cost";
import { healthOf, type Health } from "./health";
import type { Catalog, Recipe } from "./types";

/** Cards compare every recipe at the same size. */
export const CARD_SERVINGS = 2;

export interface RecipeSummary {
  recipe: Recipe;
  health: Health;
  cost: Cost;
}

export type Sort = "cheapest" | "healthiest" | "quickest";

export function summarize(recipes: Recipe[], catalog: Catalog, today: string, servings = CARD_SERVINGS): RecipeSummary[] {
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
