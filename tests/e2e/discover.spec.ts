import { expect, test, type Page } from "@playwright/test";
import { getCatalog, getRecipes } from "@/data";
import { discountedProducts, filterRecipes, fromHome, summarize, withinBudget } from "@/domain/discover";
import { formatLari } from "@/domain/money";
import { tbilisiDate } from "@/domain/offers";

const today = () => tbilisiDate(new Date());
const load = () => Promise.all([getRecipes(), getCatalog()]);
const cards = (page: Page) => page.getByRole("article");
const prices = async (page: Page) =>
  (await page.getByTestId("card-price").allTextContents()).map((text) => Number(text.replace(/[^\d.]/g, "")));

async function expectBothTotals(page: Page) {
  await expect(page).toHaveURL(/\/en\/recipes\/[a-z-]+/);
  await expect(page.getByTestId("pay-total")).toHaveText(/\d₾$/);
  await expect(page.getByTestId("used-total")).toContainText("₾");
}

test.describe("recipes", () => {
  test("lists every recipe, cheapest first", async ({ page }) => {
    const [recipes] = await load();
    await page.goto("/en/recipes");
    await expect(cards(page)).toHaveCount(recipes.length);
    const complete = (await prices(page)).slice(0, -1);
    expect(complete).toEqual([...complete].sort((a, b) => a - b));
    await cards(page).first().getByRole("link").click();
    await expectBothTotals(page);
  });

  test("filters live in the address and survive reload and back", async ({ page }) => {
    const [recipes, catalog] = await load();
    const all = summarize(recipes, catalog, today());
    const soups = filterRecipes(all, { meal: "soup" }).length;
    const healthySoups = filterRecipes(all, { meal: "soup", health: "healthy" }).length;
    await page.goto("/en/recipes");
    await page.getByLabel("Meal").selectOption("soup");
    await expect(page).toHaveURL(/meal=soup/);
    await expect(cards(page)).toHaveCount(soups);
    await page.getByRole("radio", { name: "Healthy" }).check();
    await expect(page).toHaveURL(/health=healthy/);
    await expect(cards(page)).toHaveCount(healthySoups);
    await page.reload();
    await expect(page.getByLabel("Meal")).toHaveValue("soup");
    await expect(page.getByRole("radio", { name: "Healthy" })).toBeChecked();
    await expect(cards(page)).toHaveCount(healthySoups);
    await page.goBack();
    await expect(page.getByRole("radio", { name: "All", exact: true })).toBeChecked();
    await expect(cards(page)).toHaveCount(soups);
  });

  test("ignores filter values it does not know", async ({ page }) => {
    const [recipes] = await load();
    await page.goto("/en/recipes?health=magic&meal=brunch&price=-5&time=abc&sort=random&meal=soup");
    await expect(cards(page)).toHaveCount(recipes.length);
  });

  test("says when nothing matches and clears the filters", async ({ page }) => {
    const [recipes] = await load();
    await page.goto("/en/recipes?meal=dessert&health=healthy&time=15&price=10");
    await expect(cards(page)).toHaveCount(0);
    await expect(page.getByText("No recipe matches these filters")).toBeVisible();
    await page.getByRole("link", { name: "Clear filters" }).click();
    await expect(cards(page)).toHaveCount(recipes.length);
  });
});

test.describe("budget", () => {
  test("accepts a comma and counts the chosen servings", async ({ page }) => {
    const [recipes, catalog] = await load();
    const fits = withinBudget(summarize(recipes, catalog, today(), 4), 1550).fits;
    await page.goto("/en/budget");
    await page.getByLabel("Budget").fill("15,5");
    await page.getByLabel("Servings").selectOption("4");
    await page.getByRole("button", { name: "Show dishes" }).click();
    await expect(cards(page)).toHaveCount(fits.length);
    expect(Math.max(...(await prices(page)))).toBeLessThanOrEqual(15.5);
    await cards(page).first().getByRole("link").click();
    await expectBothTotals(page);
    await expect(page.getByTestId("servings")).toHaveText("4");
    await expect(page.getByTestId("pay-total")).toHaveText(formatLari(fits[0]!.cost.pay));
  });

  for (const value of ["", "0", "-3", "abc"]) {
    test(`shows a hint for "${value}"`, async ({ page }) => {
      await page.goto("/en/budget");
      await page.getByLabel("Budget").fill(value);
      await page.getByRole("button", { name: "Show dishes" }).click();
      await expect(page.getByText("Enter an amount above 0")).toBeVisible();
      await expect(page.getByLabel("Budget")).toHaveAttribute("aria-invalid", "true");
      await expect(page.getByLabel("Budget")).toHaveValue(value);
      await expect(cards(page)).toHaveCount(0);
    });
  }

  test("shows the three closest when nothing fits", async ({ page }) => {
    const [recipes, catalog] = await load();
    const { closest } = withinBudget(summarize(recipes, catalog, today()), 100);
    await page.goto("/en/budget?amount=1");
    await expect(cards(page)).toHaveCount(3);
    await expect(cards(page).first()).toContainText(`${formatLari(closest[0]!.short)} more`);
  });
});

test("discounts are biggest first and lead to recipes", async ({ page }) => {
  const [recipes, catalog] = await load();
  const found = discountedProducts(recipes, catalog, today());
  await page.goto("/en/discounts");
  await expect(page.getByTestId("discount")).toHaveCount(found.length);
  await expect(page.getByTestId("discount").first()).toContainText(`−${found[0]!.percent}%`);
  await page.getByTestId("discount").first().getByRole("link").first().click();
  await expectBothTotals(page);
});

test("every discount has a picture, and extra dishes open on request", async ({ page }) => {
  await page.goto("/en/discounts");
  const discounts = page.getByTestId("discount");
  for (const discount of await discounts.all()) {
    await expect(discount.locator("svg").first()).toBeVisible();
    expect(await discount.getByRole("link").count()).toBeLessThanOrEqual(4);
  }
  const more = discounts.filter({ has: page.locator("summary") }).first();
  await more.locator("summary").click();
  expect(await more.getByRole("link").count()).toBeGreaterThan(4);
});

test("a discount link opens a recipe that buys the discounted product", async ({ page }) => {
  await page.goto("/en/discounts");
  const eggs = page.getByTestId("discount").filter({ has: page.getByRole("heading", { name: "Egg, 10 pc" }) });
  await eggs.getByRole("link").first().click();
  await expect(page.getByTestId("line-egg")).toContainText("Egg, 10 pc");
});

for (const path of ["", "/recipes", "/budget", "/at-home"]) {
  test(`${path || "home"} says that small basics are not in the price`, async ({ page }) => {
    await page.goto(`/en${path}`);
    await expect(page.getByText(/without small amounts of oil, salt, pepper and sugar/i).last()).toBeVisible();
    await page.goto(`/ka${path}`);
    await expect(page.getByText(/მცირე რაოდენობით ზეთი, მარილი, პილპილი და შაქარი არ შედის/).last()).toBeVisible();
  });
}

test.describe("food at home", () => {
  for (const [lang, word] of [["en", "ქათმის ფილე"], ["ka", "chicken fil"]] as const) {
    test(`finds food by its other name on /${lang}`, async ({ page }) => {
      await page.goto(`/${lang}/at-home`);
      await page.getByRole("searchbox").fill(word);
      await expect(page.getByRole("checkbox")).toHaveCount(1);
      await expect(page.getByRole("checkbox")).toHaveAttribute("value", "chicken");
    });
  }

  test("prices what is missing and carries the choice into the recipe", async ({ page }) => {
    const [recipes, catalog] = await load();
    const found = fromHome(recipes, new Set(["chicken", "rice"]), catalog, today());
    await page.goto("/en/at-home");
    await expect(cards(page)).toHaveCount(0);
    await page.getByRole("checkbox", { name: "Chicken fillet" }).check();
    await page.getByRole("checkbox", { name: "Rice", exact: true }).check();
    await expect(cards(page)).toHaveCount(found.length);
    await expect(page.getByTestId("card-price").first()).toContainText(formatLari(found[0]!.cost.pay));
    await page.reload();
    await expect(page.getByRole("checkbox", { name: "Rice", exact: true })).toBeChecked();
    await cards(page).first().getByRole("link").click();
    await expectBothTotals(page);
    await expect(page.getByTestId("pay-total")).toContainText(formatLari(found[0]!.cost.pay));
  });

  test("ignores food it does not know", async ({ page }) => {
    await page.goto("/en/at-home?have=unicorn,,water");
    await expect(page.getByRole("searchbox")).toBeVisible();
    await expect(page.getByRole("checkbox", { checked: true })).toHaveCount(0);
    await expect(cards(page)).toHaveCount(0);
  });
});

for (const path of ["recipes", "budget?amount=20", "discounts", "at-home?have=chicken"]) {
  test(`/${path} shows the demo label and fits the screen`, async ({ page }) => {
    await page.goto(`/ka/${path}`);
    await expect(page.getByText("დემო ფასებია და არა ნამდვილი").first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
