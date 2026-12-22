import { SORTS, type Filters, type Sort } from "./discover";
import type { HealthLabel } from "./health";
import { MEALS } from "./types";

export type Query = Record<string, string | string[] | undefined>;

export const HEALTH_LABELS = ["healthy", "normal", "junk"] as const satisfies HealthLabel[];
/** Lari. */
export const PRICE_LIMITS = ["10", "15", "20", "30"] as const;
/** Minutes. */
export const TIME_LIMITS = ["15", "30", "60"] as const;

const oneOf = <T extends string>(allowed: readonly T[], value: Query[string]): T | undefined => allowed.find((item) => item === value);

/** Anything the filters do not offer is ignored, so an old or edited link still works. */
export function readFilters(query: Query): { filters: Filters; sort: Sort } {
  const health = oneOf(HEALTH_LABELS, query.health);
  const meal = oneOf(MEALS, query.meal);
  const price = oneOf(PRICE_LIMITS, query.price);
  const time = oneOf(TIME_LIMITS, query.time);
  return {
    filters: {
      ...(health && { health }),
      ...(meal && { meal }),
      ...(price && { maxPrice: Number(price) * 100 }),
      ...(time && { maxMinutes: Number(time) }),
    },
    sort: oneOf(SORTS, query.sort) ?? "cheapest",
  };
}

/** Reads a comma-separated list of ids, keeping only known ones. */
export function readIds(value: Query[string], known: string[]): string[] {
  if (typeof value !== "string") return [];
  return [...new Set(value.split(","))].filter((id) => known.includes(id));
}
