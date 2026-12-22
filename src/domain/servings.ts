export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 12;
/** Cards compare every recipe at this size, and recipes open with it. */
export const DEFAULT_SERVINGS = 2;

/** Reads servings from an address; anything unusable becomes the default. */
export function readServings(value: string | string[] | undefined): number {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return DEFAULT_SERVINGS;
  const servings = Number(value);
  return servings >= MIN_SERVINGS && servings <= MAX_SERVINGS ? servings : DEFAULT_SERVINGS;
}
