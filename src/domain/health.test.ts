import { describe, expect, it } from "vitest";
import { ingredient, makeRecipe } from "./fixtures";
import { healthFromTotals, healthOf } from "./health";
import type { Nutrition } from "./types";

const plain: Nutrition = { kcal: 300, protein: 5, fat: 0, saturated: 0, sugar: 0, salt: 0 };
const points = (per100: Partial<Nutrition>, perServing: Partial<Nutrition> = {}, grams = 100) =>
  healthFromTotals({ ...plain, ...per100 }, { ...plain, ...perServing }, grams).points;

describe("points per 100 g", () => {
  it.each([
    ["fat", 3, 0], ["fat", 3.1, 1], ["fat", 17.5, 1], ["fat", 17.6, 2],
    ["saturated", 1.5, 0], ["saturated", 1.6, 1], ["saturated", 5, 1], ["saturated", 5.1, 2],
    ["sugar", 5, 0], ["sugar", 5.1, 1], ["sugar", 22.5, 1], ["sugar", 22.6, 2],
    ["salt", 0.3, 0], ["salt", 0.31, 1], ["salt", 1.5, 1], ["salt", 1.51, 2],
  ] as const)("%s %d g gives %i", (id, value, expected) => {
    expect(points({ [id]: value })).toBe(expected);
  });
});

describe("points per serving", () => {
  it.each([["fat", 21.1], ["saturated", 6.1], ["sugar", 27.1], ["salt", 1.81]] as const)("%s %d g is too much in a big serving only", (id, value) => {
    expect(points({}, { [id]: value }, 300)).toBe(2);
    expect(points({}, { [id]: value }, 90)).toBe(0);
  });
  it("adds a point above 800 kcal", () => {
    expect(points({}, { kcal: 800 })).toBe(0);
    expect(points({}, { kcal: 801 })).toBe(1);
  });
  it("takes a point off when protein gives a fifth of the calories", () => {
    expect(points({ fat: 4 }, { kcal: 400, protein: 20 })).toBe(0);
    expect(points({ fat: 4 }, { kcal: 400, protein: 19.9 })).toBe(1);
  });
});

it.each([[{ fat: 4, salt: 1 }, "healthy"], [{ fat: 4, salt: 1, sugar: 6 }, "normal"], [{ fat: 18, saturated: 6, salt: 1 }, "normal"], [{ fat: 18, saturated: 6, salt: 2 }, "junk"]])(
  "labels %j as %s", (per100, label) => {
    expect(healthFromTotals({ ...plain, ...per100 }, plain, 100).label).toBe(label);
  });

describe("healthOf", () => {
  const foods = [
    ingredient("meat", { nutrition: { kcal: 200, protein: 20, fat: 10, saturated: 4, sugar: 0, salt: 0.2 } }),
    ingredient("oil", { unit: "ml", gramsPerUnit: 0.9, basic: true, nutrition: { kcal: 900, protein: 0, fat: 100, saturated: 10, sugar: 0, salt: 0 } }),
    ingredient("water", { unit: "ml", basic: true, water: true }),
  ];
  const meat = { ingredientId: "meat", amount: 400 };
  const of = (...ingredients: { ingredientId: string; amount: number; eatenShare?: number; optional?: true }[]) => healthOf(makeRecipe({ ingredients }), foods);

  it("adds up a serving", () => {
    expect(of(meat).perServing).toMatchObject({ kcal: 400, protein: 40, fat: 20 });
    expect(of(meat).per100).toMatchObject({ kcal: 200, fat: 10 });
  });
  it("ignores added water", () => {
    expect(of(meat, { ingredientId: "water", amount: 2000 })).toEqual(of(meat));
  });
  it("counts only the frying oil that is eaten", () => {
    expect(of(meat, { ingredientId: "oil", amount: 1000, eatenShare: 0.1 }).perServing.fat).toBeCloseTo(20 + 45);
  });
  it("counts basics but not optional food", () => {
    expect(of(meat, { ingredientId: "oil", amount: 20 }).perServing.fat).toBeCloseTo(29);
    expect(of(meat, { ingredientId: "oil", amount: 20, optional: true }).perServing.fat).toBeCloseTo(20);
  });
  it("explains only what changed the label", () => {
    expect(of(meat).reasons.map((r) => [r.id, r.points])).toEqual([["fat", 1], ["saturated", 2], ["protein", -1]]);
  });
});

describe("rules added after checking the 30 recipes", () => {
  const foods = [
    ingredient("tomato", { plant: true, nutrition: { kcal: 20, protein: 1, fat: 0, saturated: 0, sugar: 3, salt: 0 } }),
    ingredient("cheese", { nutrition: { kcal: 260, protein: 14, fat: 21, saturated: 13, sugar: 0, salt: 2.8 } }),
    ingredient("potato", { nutrition: { kcal: 77, protein: 2, fat: 0, saturated: 0, sugar: 1, salt: 0 } }),
    ingredient("oil", { unit: "ml", gramsPerUnit: 0.9, basic: true, nutrition: { kcal: 900, protein: 0, fat: 100, saturated: 10, sugar: 0, salt: 0 } }),
    ingredient("fish", { nutrition: { kcal: 140, protein: 20, fat: 6, saturated: 1, sugar: 0, salt: 0.1 } }),
  ];
  const reasons = (...ingredients: { ingredientId: string; amount: number; eatenShare?: number }[]) =>
    healthOf(makeRecipe({ ingredients }), foods).reasons.map((r) => [r.id, r.points]);

  it("takes a point off when half the dish is vegetables, fruit or beans", () => {
    expect(reasons({ ingredientId: "tomato", amount: 100 }, { ingredientId: "cheese", amount: 100 })).toContainEqual(["plants", -1]);
    expect(reasons({ ingredientId: "tomato", amount: 99 }, { ingredientId: "cheese", amount: 101 })).not.toContainEqual(["plants", -1]);
  });
  it("adds two points for deep frying, but not for fish bones", () => {
    expect(reasons({ ingredientId: "potato", amount: 600 }, { ingredientId: "oil", amount: 700, eatenShare: 0.08 })).toContainEqual(["fried", 2]);
    expect(reasons({ ingredientId: "fish", amount: 700, eatenShare: 0.55 }).map(([id]) => id)).not.toContain("fried");
  });
  it("never calls a high-sugar dish healthy", () => {
    expect(healthFromTotals({ ...plain, sugar: 23 }, plain, 100)).toMatchObject({ points: 2, label: "normal" });
  });
});
