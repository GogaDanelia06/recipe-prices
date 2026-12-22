import { expect, it } from "vitest";
import { dropProgress, landedCount } from "./timeline";

it("starts empty, ends full and never goes backwards", () => {
  const counts = Array.from({ length: 101 }, (_, i) => landedCount(i / 100, 8));
  expect(counts[0]).toBe(0);
  expect(counts[100]).toBe(8);
  expect(counts).toEqual([...counts].sort((a, b) => a - b));
});

it("lets every food finish before the end", () => {
  for (let i = 0; i < 8; i++) expect(dropProgress(0.97, i)).toBe(1);
});
