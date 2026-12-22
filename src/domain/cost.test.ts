import { describe, expect, it } from "vitest";
import { chooseProduct, costOf, needsFor, waterFor } from "./cost";
import { makeCatalog, makeRecipe, offer, product, TODAY } from "./fixtures";
import type { Catalog, Match } from "./types";

function withChicken(packSize: number, price: number, extra: Parameters<typeof product>[2] = {}, status: Match["status"] = "approved"): Catalog {
  const catalog = makeCatalog();
  const id = `chicken-${packSize}-${price}`;
  catalog.products.push(product(id, packSize, extra));
  catalog.offers.push(offer(id, price, { storeId: "b" }));
  catalog.matches.push({ productId: id, ingredientId: "chicken", status });
  return catalog;
}
const choose = (amount: number, catalog = makeCatalog(), id = "chicken") => chooseProduct(id, amount, catalog, TODAY);

describe("chooseProduct", () => {
  it.each([[300, 1, 400, 240], [600, 2, 800, 480], [500, 1, 400, 400]])("%i g from 500 g packs", (amount, packs, pay, used) => {
    expect(choose(amount)).toMatchObject({ packs, pay, used });
  });
  it("does not round food sold by weight", () => {
    expect(choose(250, withChicken(1000, 480, { soldBy: "weight" }))).toMatchObject({ packs: null, pay: 120, used: 120 });
  });
  it("prefers the bigger pack when the payment is equal", () => {
    expect(choose(300, withChicken(1000, 400))?.product.packSize).toBe(1000);
  });
  it("prefers paying less over a better price per gram", () => {
    expect(choose(300, withChicken(1000, 600))?.product.packSize).toBe(500);
  });
  it("buys whole eggs but counts the part used", () => {
    expect(choose(1.5, makeCatalog(), "egg")).toMatchObject({ packs: 2, pay: 90, used: 68 });
  });
  it.each(["suggested", "rejected"] as const)("ignores a %s match", (status) => {
    expect(choose(300, withChicken(1000, 50, {}, status))?.pay).toBe(400);
  });
  it("returns nothing when every offer has expired", () => {
    expect(chooseProduct("chicken", 300, makeCatalog(), "2027-02-01")).toBeNull();
  });
});

describe("costOf", () => {
  const cost = (ingredients: { ingredientId: string; amount: number; optional?: true }[], options: { servings?: number; owned?: string[]; basics?: boolean; catalog?: Catalog } = {}) => {
    const catalog = options.catalog ?? makeCatalog();
    return costOf(needsFor(makeRecipe({ ingredients }), options.servings ?? 2, catalog, new Set(options.owned)), catalog, TODAY, options.basics);
  };
  const chicken = { ingredientId: "chicken", amount: 300 };

  it("scales amounts with servings", () => {
    expect(cost([chicken], { servings: 4 })).toMatchObject({ pay: 800, used: 480 });
  });
  it.each([["salt", 10, "basic"], ["oil", 30, "basic"], ["oil", 31, "buy"]])("%s %i is %s", (ingredientId, amount, kind) => {
    expect(cost([{ ingredientId, amount }]).lines[0]?.need.kind).toBe(kind);
  });
  it("judges basics by the recipe's own servings", () => {
    expect(cost([{ ingredientId: "oil", amount: 30 }], { servings: 6 }).lines[0]?.need).toEqual({ ingredientId: "oil", amount: 90, kind: "basic" });
  });
  it("adds basics only when asked", () => {
    const items = [chicken, { ingredientId: "oil", amount: 30 }];
    expect(cost(items)).toMatchObject({ pay: 400, used: 240 });
    expect(cost(items, { basics: true })).toMatchObject({ pay: 1000, used: 258 });
  });
  it("measures water for the method without charging for it", () => {
    const recipe = makeRecipe({ ingredients: [chicken, { ingredientId: "water", amount: 300 }] });
    expect(waterFor(recipe, 4, makeCatalog())).toBe(600);
    expect(waterFor(makeRecipe(), 4, makeCatalog())).toBe(0);
  });
  it("never charges for water", () => {
    expect(cost([chicken, { ingredientId: "water", amount: 1000 }], { basics: true })).toMatchObject({ pay: 1000 - 600, missing: [] });
    expect(cost([{ ingredientId: "water", amount: 1000 }]).lines).toEqual([]);
  });
  it("lists optional and owned food without charging for it", () => {
    const result = cost([chicken, { ingredientId: "egg", amount: 2, optional: true }], { owned: ["chicken"] });
    expect(result.lines.map((l) => l.need.kind)).toEqual(["owned", "optional"]);
    expect(result).toMatchObject({ pay: 0, used: 0, missing: [] });
  });
  it("names what has no price and still adds up the rest", () => {
    const catalog = makeCatalog();
    catalog.offers = catalog.offers.filter((o) => o.productId !== "egg-1");
    expect(cost([chicken, { ingredientId: "egg", amount: 2 }], { catalog })).toMatchObject({ pay: 400, missing: ["egg"] });
  });
});
