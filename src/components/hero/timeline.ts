const FIRST = 0.07;
const GAP = 0.098;
const LENGTH = 0.15;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** How far food number `index` has travelled into the bowl, 0 to 1. */
export const dropProgress = (scroll: number, index: number): number => clamp((scroll - FIRST - index * GAP) / LENGTH);

export const landedCount = (scroll: number, count: number): number =>
  Array.from({ length: count }, (_, i) => dropProgress(scroll, i)).filter((t) => t >= 0.9).length;

/** The receipt replaces the headline once the dish starts to build. */
export const isBuilding = (scroll: number): boolean => scroll > 0.035;

/** Spreads the pieces of one food out in time, with a soft start and stop. */
export function pieceProgress(foodProgress: number, delay: number): number {
  const spread = 0.4;
  const t = clamp((foodProgress - delay * spread) / (1 - spread));
  return t * t * (3 - 2 * t);
}
