import { PRODUCTS } from "./data";

const FIRST = 0.07;
const GAP = 0.098;
const LENGTH = 0.15;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** How far product `index` has travelled into the bowl, 0 to 1. */
export const dropProgress = (scroll: number, index: number) => clamp((scroll - FIRST - index * GAP) / LENGTH);

export const landedCount = (scroll: number) => PRODUCTS.filter((_, i) => dropProgress(scroll, i) >= 0.9).length;

/** The receipt replaces the headline once the dish starts to build. */
export const isBuilding = (scroll: number) => scroll > 0.035;

export function pieceProgress(cluster: number, delay: number) {
  const spread = 0.4;
  const t = clamp((cluster - delay * spread) / (1 - spread));
  return t * t * (3 - 2 * t);
}
