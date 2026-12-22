import { describe, expect, it } from "vitest";
import { costOf } from "./cost";
import { makeCatalog, makeRecipe, TODAY } from "./fixtures";
import { addRecipe, combineNeeds, EMPTY_LIST, groupByStore, readList, removeRecipe, toggleId, type SavedList } from "./list";

const catalog = makeCatalog();
const dish = (id: string, ...ingredients: [string, number][]) =>
  makeRecipe({ id, ingredients: ingredients.map(([ingredientId, amount]) => ({ ingredientId, amount })) });
const saved = (...recipes: [string, string[]?][]): SavedList => ({
  ...EMPTY_LIST, recipes: recipes.map(([recipeId, owned = []]) => ({ recipeId, servings: 2, owned })),
});
const recipes = [
  dish("one", ["chicken", 300], ["oil", 20], ["egg", 1]),
  dish("two", ["chicken", 200], ["oil", 200]),
  dish("three", ["oil", 20], ["salt", 5]),
];
const needs = (list: SavedList) => combineNeeds(list, recipes, catalog);

describe("combineNeeds", () => {
  it("buys one pack for two recipes that share it", () => {
    const all = needs(saved(["one"], ["two"]));
    expect(all.find((n) => n.ingredientId === "chicken")).toEqual({ ingredientId: "chicken", amount: 500, kind: "buy" });
    const chicken = costOf(all, catalog, TODAY).lines.find((l) => l.need.ingredientId === "chicken");
    expect(chicken?.choice).toMatchObject({ packs: 1, pay: 400 });
  });
  it("buys the whole amount when one recipe needs a lot of a basic", () => {
    expect(needs(saved(["one"], ["two"])).filter((n) => n.ingredientId === "oil")).toEqual([{ ingredientId: "oil", amount: 220, kind: "buy" }]);
  });
  it("keeps two small basics as a basic", () => {
    expect(needs(saved(["one"], ["three"])).find((n) => n.ingredientId === "oil")).toEqual({ ingredientId: "oil", amount: 40, kind: "basic" });
  });
  it("still buys food owned for only one recipe", () => {
    expect(needs(saved(["one", ["chicken"]], ["two"])).find((n) => n.ingredientId === "chicken")).toEqual({ ingredientId: "chicken", amount: 200, kind: "buy" });
    expect(needs(saved(["one", ["chicken"]])).some((n) => n.ingredientId === "chicken")).toBe(false);
  });
  it("scales servings and leaves out removed food", () => {
    const list = { ...saved(["one"]), removed: ["egg"] };
    list.recipes[0]!.servings = 4;
    expect(needs(list).map((n) => [n.ingredientId, n.amount])).toEqual([["chicken", 600], ["oil", 40]]);
  });
});

it("groupByStore has subtotals that add up to the total", () => {
  const cost = costOf(needs(saved(["one"], ["two"])), catalog, TODAY);
  const groups = groupByStore(cost);
  expect(groups.map((g) => [g.storeId, g.pay])).toEqual([["a", 445], ["b", 600]]);
  expect(groups.reduce((sum, g) => sum + g.pay, 0)).toBe(cost.pay);
});

describe("readList", () => {
  const known = new Set(["one", "two"]);
  const read = (value: unknown) => readList(JSON.stringify(value), known);

  it.each([null, "", "{oops", "null", "[]", "7", '{"version":2,"recipes":[]}', '{"version":1}'])("treats %s as an empty list", (json) =>
    expect(readList(json, known)).toEqual(EMPTY_LIST));
  it("reads back what was saved", () => {
    const list = { ...saved(["one", ["egg"]], ["two"]), ticked: ["oil"], removed: ["egg"] };
    expect(read(list)).toEqual(list);
  });
  it("keeps the valid parts and drops the rest", () => {
    const good = { recipeId: "one", servings: 3, owned: ["egg"] };
    const damaged = { version: 1, recipes: [{ ...good, recipeId: "gone" }, null, { ...good, owned: ["egg", 5] }, good, { recipeId: "two", servings: 99, owned: [] }], ticked: ["oil", 4, null], removed: "x" };
    expect(read(damaged)).toEqual({ version: 1, recipes: [good], ticked: ["oil"], removed: [] });
  });
});

describe("changing the list", () => {
  it("updates a recipe that is already there", () => {
    const list = addRecipe(saved(["one"], ["two"]), { recipeId: "one", servings: 5, owned: ["egg"] }, ["chicken"]);
    expect(list.recipes).toEqual([{ recipeId: "one", servings: 5, owned: ["egg"] }, { recipeId: "two", servings: 2, owned: [] }]);
  });
  it("brings back removed and ticked food that a new recipe needs", () => {
    const list = addRecipe({ ...saved(["one"]), ticked: ["chicken", "egg"], removed: ["chicken", "oil"] }, { recipeId: "two", servings: 2, owned: [] }, ["chicken"]);
    expect([list.ticked, list.removed]).toEqual([["egg"], ["oil"]]);
  });
  it("leaves food alone that the new recipe does not have to buy", () => {
    const before = { ...saved(["one"]), ticked: ["chicken", "egg"], removed: ["oil"] };
    const list = addRecipe(before, { recipeId: "two", servings: 2, owned: ["chicken"] }, ["chicken", "oil"]);
    expect([list.ticked, list.removed]).toEqual([["chicken", "egg"], []]);
  });
  it("forgets ticks and removals with the last recipe", () => {
    expect(removeRecipe({ ...saved(["one"]), ticked: ["egg"], removed: ["oil"] }, "one")).toEqual(EMPTY_LIST);
    expect(removeRecipe(saved(["one"], ["two"]), "one")).toEqual(saved(["two"]));
  });
  it("switches an id on and off", () => {
    expect(toggleId(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleId(["a", "b"], "a")).toEqual(["b"]);
  });
});
