import { describe, expect, it } from "vitest";
import { discountedProducts, filterRecipes, fromHome, sortRecipes, summarize, withinBudget } from "./discover";
import { makeCatalog, makeRecipe, offer, product, TODAY } from "./fixtures";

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

describe("filterRecipes", () => {
  it("keeps everything without filters", () => expect(filterRecipes(all, {})).toHaveLength(3));
  it("hides incomplete recipes when there is a price limit", () => {
    expect(ids(filterRecipes(all, { maxPrice: 800 }))).toEqual(["dear", "cheap"]);
    expect(ids(filterRecipes(all, { maxPrice: 799 }))).toEqual(["cheap"]);
  });
  it("limits time, meal and health together", () => {
    expect(ids(filterRecipes(all, { maxMinutes: 5 }))).toEqual(["dear", "incomplete"]);
    expect(filterRecipes(all, { meal: "soup" })).toEqual([]);
    const label = all[0]!.health.label;
    expect(filterRecipes(all, { health: label, meal: "main", maxMinutes: 5 })).toHaveLength(2);
    expect(filterRecipes(all, { health: label === "junk" ? "healthy" : "junk" })).toEqual([]);
  });
});

describe("withinBudget", () => {
  it("fits a total equal to the budget, cheapest first, without incomplete recipes", () => {
    const { fits, closest } = withinBudget(all, 800);
    expect(ids(fits)).toEqual(["cheap", "dear"]);
    expect(closest).toEqual([]);
  });
  it("offers the three closest with the amount that is short", () => {
    const many = summarize([1, 2, 3, 4].map((n) => makeRecipe({ id: `eggs-${n}`, ingredients: [{ ingredientId: "egg", amount: n * 2 }] })), makeCatalog(), TODAY);
    const { fits, closest } = withinBudget([...many].reverse(), 50);
    expect(fits).toEqual([]);
    expect(closest.map((c) => [c.summary.recipe.id, c.short])).toEqual([["eggs-1", 40], ["eggs-2", 130], ["eggs-3", 220]]);
  });
});

describe("discountedProducts", () => {
  const eggs = makeRecipe({ id: "eggs", ingredients: [{ ingredientId: "egg", amount: 2 }, { ingredientId: "oil", amount: 10 }] });
  const chicken = makeRecipe({ id: "chicken" });
  const withOffers = (...offers: ReturnType<typeof offer>[]) => ({ ...makeCatalog(), offers });
  const found = (catalog: ReturnType<typeof makeCatalog>, list = [eggs, chicken]) =>
    discountedProducts(list, catalog, TODAY).map((d) => [d.product.id, d.percent, d.recipes.map((r) => r.recipe.id)]);

  it("sorts by percent and names the recipes", () => {
    expect(found(withOffers(offer("egg-1", 45, { oldPrice: 50 }), offer("chicken-500", 400, { oldPrice: 800 }))))
      .toEqual([["chicken-500", 50, ["chicken"]], ["egg-1", 10, ["eggs"]]]);
  });
  it("links with the servings at which the discounted pack is the one to buy", () => {
    const catalog = withOffers(offer("egg-1", 45), offer("egg-10", 200, { oldPrice: 400 }));
    catalog.products.push(product("egg-10", 10, { unit: "pc" }));
    catalog.matches.push({ productId: "egg-10", ingredientId: "egg", status: "approved" });
    expect(discountedProducts([eggs], catalog, TODAY)[0]?.recipes).toEqual([{ recipe: eggs, servings: 5 }]);
    const oneEgg = { ...eggs, ingredients: [{ ingredientId: "egg", amount: 0.5 }] };
    expect(discountedProducts([oneEgg], catalog, TODAY)).toEqual([]);
  });
  it("shows a product once, with its biggest discount", () => {
    const [best, ...rest] = discountedProducts([chicken], withOffers(offer("chicken-500", 500, { oldPrice: 600 }), offer("chicken-500", 400, { oldPrice: 800, storeId: "b" })), TODAY);
    expect(best?.offer.storeId).toBe("b");
    expect(rest).toEqual([]);
  });
  it("hides expired offers, prices that did not drop, unused products and basics", () => {
    expect(found(withOffers(offer("egg-1", 45, { oldPrice: 90, endsOn: "2026-12-21" }), offer("chicken-500", 400), offer("chicken-500", 400, { oldPrice: 400 })))).toEqual([]);
    expect(found(withOffers(offer("oil-1l", 300, { oldPrice: 600 })))).toEqual([]);
    expect(found(withOffers(offer("chicken-500", 400, { oldPrice: 800 })), [eggs])).toEqual([]);
  });
  it("hides products whose match is not approved", () => {
    const catalog = withOffers(offer("chicken-500", 400, { oldPrice: 800 }));
    expect(found({ ...catalog, matches: catalog.matches.map((m) => ({ ...m, status: "suggested" as const })) })).toEqual([]);
  });
});

describe("fromHome", () => {
  const both = makeRecipe({ id: "both", ingredients: [{ ingredientId: "chicken", amount: 300 }, { ingredientId: "egg", amount: 2 }, { ingredientId: "salt", amount: 3 }] });
  const twoPacks = makeRecipe({ id: "two-packs", ingredients: [{ ingredientId: "chicken", amount: 900 }, { ingredientId: "egg", amount: 1 }] });
  const list = [twoPacks, both];
  const home = (...owned: string[]) => fromHome(list, new Set(owned), makeCatalog(), TODAY).map((s) => [s.recipe.id, s.cost.pay]);

  it("sorts by what is still to be paid", () => {
    expect(home("egg")).toEqual([["both", 400], ["two-packs", 800]]);
    expect(home("chicken")).toEqual([["two-packs", 45], ["both", 90]]);
  });
  it("costs nothing when everything is at home", () => expect(home("chicken", "egg").map(([, pay]) => pay)).toEqual([0, 0]));
  it("leaves out recipes that use none of the chosen food", () => {
    expect(home()).toEqual([]);
    expect(home("salt")).toEqual([]);
  });
});
