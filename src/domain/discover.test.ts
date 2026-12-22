import { describe, expect, it } from "vitest";
import { sortRecipes, summarize } from "./discover";
import { makeCatalog, makeRecipe, TODAY } from "./fixtures";

const recipes = [
  makeRecipe({ id: "dear", ingredients: [{ ingredientId: "chicken", amount: 900 }], minutes: 5 }),
  makeRecipe({ id: "incomplete", ingredients: [{ ingredientId: "chicken", amount: 10 }, { ingredientId: "ghost", amount: 1 }], minutes: 1 }),
  makeRecipe({ id: "cheap", ingredients: [{ ingredientId: "egg", amount: 2 }], minutes: 40 }),
];
const all = summarize(recipes, makeCatalog(), TODAY);
const ids = (list: typeof all) => list.map((s) => s.recipe.id);

describe("summarize", () => {
  it("prices two servings unless told otherwise", () => {
    expect(all[0]?.cost.pay).toBe(800);
    expect(summarize(recipes, makeCatalog(), TODAY, 4)[0]?.cost.pay).toBe(1600);
  });
});

describe("sortRecipes", () => {
  it.each([["cheapest", ["cheap", "dear", "incomplete"]], ["quickest", ["dear", "cheap", "incomplete"]]] as const)(
    "%s first, with incomplete prices last", (sort, expected) => {
      expect(ids(sortRecipes(all, sort))).toEqual(expected);
    });
  it("puts lower health points first", () => {
    const [a, b] = [{ ...all[0]!, health: { ...all[0]!.health, points: 5 } }, { ...all[2]!, health: { ...all[2]!.health, points: 1 } }];
    expect(ids(sortRecipes([a, b], "healthiest"))).toEqual(["cheap", "dear"]);
  });
});
