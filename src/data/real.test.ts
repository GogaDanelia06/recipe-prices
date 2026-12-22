import { expect, it } from "vitest";
import { chooseProduct } from "@/domain/cost";
import { getCatalog, getRecipes, realCatalog } from "./index";
import { ingredients } from "./ingredients";
import links from "./real/links.json" with { type: "json" };
import { validateData } from "./schema";

const newest = realCatalog.offers.map((o) => o.seenOn).sort().at(-1) ?? "";

it("has no mistakes in the real prices", async () => {
  expect(validateData(realCatalog, await getRecipes())).toEqual([]);
});

it("shows real prices unless demo prices are asked for", async () => {
  const catalog = await getCatalog();
  expect(catalog.stores.some((s) => s.demo)).toBe(false);
});

it("links each store product once", () => {
  const ids = links.map((l) => `${l.store}:${l.sku}`);
  expect(new Set(ids).size).toBe(ids.length);
});

it("links almost every ingredient to a real product", () => {
  const linked = new Set(links.map((l) => l.ingredientId));
  expect(ingredients.filter((i) => !i.water && !linked.has(i.id)).map((i) => i.id)).toEqual(["basil"]);
});

it("has a current price for most ingredients on the day of the last update", () => {
  const priced = ingredients.filter((i) => chooseProduct(i.id, 1, realCatalog, newest));
  expect(priced.length).toBeGreaterThan(ingredients.length * 0.8);
});
