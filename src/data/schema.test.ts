import { describe, expect, it } from "vitest";
import { makeCatalog, makeRecipe, product } from "@/domain/fixtures";
import type { Catalog, Recipe } from "@/domain/types";
import { validateData } from "./schema";

type Change = (catalog: Catalog, recipe: Recipe) => void;

const cases: [string, Change, string][] = [
  ["an empty Georgian name", (_, r) => { r.name.ka = " "; }, "test-dish"],
  ["a recipe with an unknown ingredient", (_, r) => { r.ingredients[0]!.ingredientId = "dragon"; }, "dragon"],
  ["a match with an unknown product", (c) => { c.matches.push({ productId: "ghost", ingredientId: "chicken", status: "approved" }); }, "ghost"],
  ["a product measured differently from its ingredient", (c) => { c.products[0]!.unit = "pc"; }, "chicken-500"],
  ["a duplicate id", (c) => { c.products.push(product("chicken-500", 500)); }, "chicken-500"],
  ["an old price that is not higher", (c) => { c.offers[0]!.oldPrice = 400; }, "chicken-500"],
  ["a price that is not whole tetri", (c) => { c.offers[0]!.price = 399.5; }, "chicken-500"],
  ["an amount of zero", (_, r) => { r.ingredients[0]!.amount = 0; }, "test-dish"],
];

describe("validateData", () => {
  it("accepts valid data", () => {
    expect(validateData(makeCatalog(), [makeRecipe()])).toEqual([]);
  });

  it.each(cases)("reports %s", (_name, change, mention) => {
    const catalog = makeCatalog();
    const recipe = makeRecipe();
    change(catalog, recipe);
    const problems = validateData(catalog, [recipe]);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain(mention);
  });
});
