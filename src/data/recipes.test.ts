import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { healthOf } from "@/domain/health";
import { MEALS } from "@/domain/types";
import { catalogFor, getCatalog, getRecipe, getRecipes } from "./index";
import { validateData } from "./schema";

const catalog = await getCatalog(new Date("2026-12-22T10:00:00Z"));
const recipes = await getRecipes();

it("has 30 valid recipes with unique ids", () => {
  expect(recipes).toHaveLength(30);
  expect(validateData(catalog, recipes)).toEqual([]);
});

it.each(MEALS)("has at least 3 recipes for %s", (meal) => {
  expect(recipes.filter((r) => r.meal === meal).length).toBeGreaterThanOrEqual(3);
});

it("has at least 3 recipes for each health label", () => {
  const labels = recipes.map((r) => healthOf(r, catalog.ingredients).label);
  for (const label of ["healthy", "normal", "junk"]) expect(labels.filter((l) => l === label).length).toBeGreaterThanOrEqual(3);
});

it.each([["greek-salad", "normal"], ["homemade-fries", "junk"], ["pelamushi", "normal"], ["chicken-rice-bowl", "healthy"], ["burger-fries", "junk"]])(
  "labels %s as %s", (id, label) => {
    expect(healthOf(recipes.find((r) => r.id === id)!, catalog.ingredients).label).toBe(label);
  });

describe.each(recipes.map((r) => [r.id, r] as const))("%s", (_id, recipe) => {
  it("has at least 3 steps", () => {
    expect(recipe.steps.length).toBeGreaterThanOrEqual(3);
  });
  it("is written in Georgian letters in the Georgian version", () => {
    for (const { ka } of [recipe.name, recipe.description, ...recipe.steps]) {
      expect(ka).toMatch(/[ა-ჰ]/);
      expect(ka).not.toMatch(/[A-Za-z]/);
    }
  });
});

it("keeps the eight foods from the approved home screen in the bowl", async () => {
  const bowl = await getRecipe("chicken-rice-bowl");
  const ids = bowl?.ingredients.map((i) => i.ingredientId);
  for (const id of ["rice", "chicken", "chickpeas", "cucumber", "cherry-tomato", "egg", "basil", "lemon"]) expect(ids).toContain(id);
});

it("has 21 photos, each with a file and a full credit", () => {
  const photos = recipes.flatMap((r) => (r.photo ? [{ id: r.id, ...r.photo }] : []));
  expect(photos).toHaveLength(21);
  for (const { id, src, author, license, licenseUrl, url } of photos) {
    expect(src).toBe(`/photos/${id}.webp`);
    expect(statSync(`public${src}`).size).toBeLessThan(400_000);
    expect(author && license).toBeTruthy();
    expect(licenseUrl).toMatch(/^https:/);
    expect(url).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  }
});

it("returns null for an unknown recipe", async () => {
  expect(await getRecipe("nope")).toBeNull();
});

it("cuts the catalog down to what a page needs", () => {
  const small = catalogFor(catalog, ["egg"]);
  expect(small.ingredients.map((i) => i.id)).toEqual(["egg"]);
  expect(small.products).toHaveLength(3);
  expect(small.offers).toHaveLength(3);
});
