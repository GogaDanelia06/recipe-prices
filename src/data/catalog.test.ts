import { describe, expect, it } from "vitest";
import { chooseProduct } from "@/domain/cost";
import { isValidOffer } from "@/domain/offers";
import type { Catalog } from "@/domain/types";
import { ingredients } from "./ingredients";
import { demoOffers } from "./offers";
import { matches, products, stores } from "./products";
import { validateData } from "./schema";

const catalogOn = (today: string): Catalog => ({ ingredients, stores, products, matches, offers: demoOffers(today) });
const BOWL = ["rice", "chicken", "chickpeas", "cucumber", "cherry-tomato", "egg", "basil", "lemon"];

it("has no mistakes in the data", () => {
  expect(validateData(catalogOn("2026-12-22"), [])).toEqual([]);
});

it.each(ingredients.map((i) => [i.id, i] as const))("%s has a named source and believable nutrition", (_id, { source, nutrition: n }) => {
  expect(source).toMatch(/^(USDA FDC \d+( \(closest match: .+\))?|Label: .+)$/);
  expect(n.kcal).toBeGreaterThanOrEqual((4 * n.protein + 9 * n.fat) * 0.8 - 1);
  expect(n.saturated).toBeLessThanOrEqual(n.fat);
});

it("uses only demo stores", () => {
  expect(stores.map((s) => s.name.en)).toEqual(["Demo store A", "Demo store B", "Demo store C"]);
});

describe.each(["2026-12-22", "2027-06-01"])("demo prices on %s", (today) => {
  const catalog = catalogOn(today);
  const buyable = ingredients.filter((i) => !i.water);
  const valid = catalog.offers.filter((o) => isValidOffer(o, today));

  it("includes expired offers, food by weight and discounts", () => {
    expect(valid.length).toBeLessThan(catalog.offers.length);
    expect(products.some((p) => p.soldBy === "weight")).toBe(true);
    expect(valid.some((o) => o.oldPrice)).toBe(true);
  });
  it("includes two packs of one food that cost the same", () => {
    const prices = valid.flatMap((o) => {
      const match = matches.find((m) => m.productId === o.productId);
      const sold = products.find((p) => p.id === o.productId)?.soldBy;
      return match && sold === "pack" ? [`${match.ingredientId}:${o.price}`] : [];
    });
    expect(new Set(prices).size).toBeLessThan(prices.length);
  });
  it("leaves exactly one ingredient without a price, and none from the bowl", () => {
    const without = buyable.filter((i) => !chooseProduct(i.id, 1, catalog, today)).map((i) => i.id);
    expect(without).toEqual(["tahini"]);
    expect(BOWL).not.toContain(without[0]);
  });
});
