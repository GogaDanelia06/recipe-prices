import { describe, expect, it } from "vitest";
import { mergePrices } from "./merge.mjs";

const link = { ingredientId: "rice", store: "nabiji", sku: "1", name: "Rice 1kg", size: 1000, soldBy: "pack" };
const list = (item: object, seenOn = "2026-12-22") => ({ nabiji: { seenOn, items: [{ sku: "1", name: "Rice 1kg", price: 230, url: "u", ...item }] } });
const last = { store: "nabiji", sku: "1", price: 200, seenOn: "2026-12-21", url: "u" };

describe("mergePrices", () => {
  it("takes the price, old price and date", () => {
    expect(mergePrices([link], list({ oldPrice: 300 }), [])).toEqual({
      prices: [{ store: "nabiji", sku: "1", price: 230, oldPrice: 300, seenOn: "2026-12-22", url: "u" }], warnings: [],
    });
  });
  it("keeps the last price and its date when the store or product is missing", () => {
    expect(mergePrices([link], { nabiji: null }, [last]).prices).toEqual([last]);
    expect(mergePrices([link], list({ sku: "2" }), [last]).prices).toEqual([last]);
  });
  it.each([["was renamed", { name: "Rice 500g" }], ["changed by more than 70%", { price: 400 }]])("asks for a check when a product %s", (_why, change) => {
    const { prices, warnings } = mergePrices([link], list(change), [last]);
    expect(prices).toEqual([last]);
    expect(warnings).toHaveLength(1);
  });
  it("leaves out a renamed product that never had a price", () => {
    expect(mergePrices([link], list({ name: "Rice 500g" }), []).prices).toEqual([]);
  });
  it("prices one piece of food sold by the kilo", () => {
    expect(mergePrices([{ ...link, share: 0.12 }], list({ price: 375 }), []).prices[0]?.price).toBe(45);
  });
});
