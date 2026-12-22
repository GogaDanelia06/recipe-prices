import { needsFor, type Cost, type CostLine, type Need } from "./cost";
import { MAX_SERVINGS, MIN_SERVINGS } from "./servings";
import type { Catalog, Recipe, StoreId } from "./types";

export interface SavedRecipe {
  recipeId: string;
  servings: number;
  /** Ingredient ids already at home for this recipe. */
  owned: string[];
}

export interface SavedList {
  version: 1;
  recipes: SavedRecipe[];
  /** Ingredient ids. */
  ticked: string[];
  removed: string[];
}

export interface StoreGroup {
  storeId: StoreId;
  lines: CostLine[];
  pay: number;
}

export const EMPTY_LIST: SavedList = { version: 1, recipes: [], ticked: [], removed: [] };

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;
const strings = (value: unknown): string[] =>
  Array.isArray(value) ? [...new Set(value.filter((item): item is string => typeof item === "string"))] : [];

function parse(json: string | null): unknown {
  try {
    return JSON.parse(json ?? "null");
  } catch {
    return null;
  }
}

/** The browser's copy may be old, damaged or edited, so only what is still usable is kept. */
export function readList(json: string | null, recipeIds: ReadonlySet<string>): SavedList {
  const value = parse(json);
  if (!isObject(value) || value.version !== 1 || !Array.isArray(value.recipes)) return EMPTY_LIST;
  const recipes = new Map<string, SavedRecipe>();
  for (const item of value.recipes as unknown[]) {
    if (!isObject(item)) continue;
    const { recipeId, servings } = item;
    const usable = typeof recipeId === "string" && recipeIds.has(recipeId) && !recipes.has(recipeId) &&
      Number.isInteger(servings) && Number(servings) >= MIN_SERVINGS && Number(servings) <= MAX_SERVINGS;
    if (usable) recipes.set(recipeId, { recipeId, servings: Number(servings), owned: strings(item.owned) });
  }
  return { version: 1, recipes: [...recipes.values()], ticked: strings(value.ticked), removed: strings(value.removed) };
}

/** Adds up what all recipes need. One recipe that must buy an ingredient turns the whole amount into a purchase. */
export function combineNeeds(list: SavedList, recipes: Recipe[], catalog: Catalog): Need[] {
  const combined = new Map<string, Need>();
  for (const { recipeId, servings, owned } of list.recipes) {
    const recipe = recipes.find((r) => r.id === recipeId);
    if (!recipe) continue;
    for (const need of needsFor(recipe, servings, catalog, new Set(owned))) {
      if (need.kind === "owned" || need.kind === "optional" || list.removed.includes(need.ingredientId)) continue;
      const earlier = combined.get(need.ingredientId);
      combined.set(need.ingredientId, {
        ingredientId: need.ingredientId,
        amount: need.amount + (earlier?.amount ?? 0),
        kind: earlier?.kind === "buy" ? "buy" : need.kind,
      });
    }
  }
  return [...combined.values()];
}

export function groupByStore(cost: Cost): StoreGroup[] {
  const groups = new Map<StoreId, StoreGroup>();
  for (const line of cost.lines) {
    if (line.need.kind !== "buy" || !line.choice) continue;
    const { storeId } = line.choice.offer;
    const group = groups.get(storeId) ?? { storeId, lines: [], pay: 0 };
    groups.set(storeId, { storeId, lines: [...group.lines, line], pay: group.pay + line.choice.pay });
  }
  return [...groups.values()].sort((a, b) => a.storeId.localeCompare(b.storeId));
}

/** A recipe is listed once. Food it has to buy comes back even if it was ticked or removed before. */
export function addRecipe(list: SavedList, entry: SavedRecipe, neededIds: string[]): SavedList {
  const known = list.recipes.some((r) => r.recipeId === entry.recipeId);
  const others = (ids: string[]) => ids.filter((id) => !neededIds.includes(id) || entry.owned.includes(id));
  return {
    version: 1,
    recipes: known ? list.recipes.map((r) => (r.recipeId === entry.recipeId ? entry : r)) : [...list.recipes, entry],
    ticked: others(list.ticked),
    removed: others(list.removed),
  };
}

export function removeRecipe(list: SavedList, recipeId: string): SavedList {
  const recipes = list.recipes.filter((r) => r.recipeId !== recipeId);
  return recipes.length > 0 ? { ...list, recipes } : EMPTY_LIST;
}

export const toggleId = (ids: string[], id: string): string[] => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]);
