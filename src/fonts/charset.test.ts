import { expect, it } from "vitest";
import { demoCatalog, getRecipes, realCatalog } from "@/data";
import { healthOf } from "@/domain/health";
import { t } from "@/i18n/dictionary";
import { reasonText } from "@/i18n/format";
import { CHARSET } from "./charset";

function textsIn(value: unknown): string[] {
  if (typeof value === "string") return [value];
  return typeof value === "object" && value !== null ? Object.values(value).flatMap(textsIn) : [];
}

// The stores' own product names may use any alphabet, so rare letters there fall back to a system font.
it("covers every character the site shows", async () => {
  const demo = demoCatalog("2026-12-22");
  const { ingredients } = demo;
  const reasons = (await getRecipes()).flatMap((recipe) => healthOf(recipe, ingredients).reasons.map((reason) => reasonText(reason, "ka")));
  const shown = textsIn([t("ka"), t("en"), await getRecipes(), demo, realCatalog.stores, realCatalog.products.map((p) => p.name), reasons, "×−+≈\u00a00123456789₾%"]).join("");
  expect([...new Set(shown)].filter((letter) => !CHARSET.includes(letter))).toEqual([]);
});
