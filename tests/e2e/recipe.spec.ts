import { expect, test } from "@playwright/test";
import { getCatalog, getRecipe } from "@/data";
import { costOf, needsFor } from "@/domain/cost";
import { formatLari } from "@/domain/money";
import { tbilisiDate } from "@/domain/offers";

const BOWL = "/en/recipes/chicken-rice-bowl";

async function bowlCost(servings: number, owned: string[] = [], basics = false) {
  const catalog = await getCatalog();
  const recipe = await getRecipe("chicken-rice-bowl");
  if (!recipe) throw new Error("bowl is missing");
  return costOf(needsFor(recipe, servings, catalog, new Set(owned)), catalog, tbilisiDate(new Date()), basics);
}

test("opens in Georgian by default and is hidden from search", async ({ page }) => {
  const response = await page.goto("/");
  await expect(page).toHaveURL(/\/ka$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ka");
  expect(response?.headers()["x-robots-tag"]).toContain("noindex");
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
});

for (const path of ["/de", "/en/recipes/dragon-soup", "/en/nowhere/at/all"]) {
  test(`shows a 404 with a way home for ${path}`, async ({ page }) => {
    expect((await page.goto(path))?.status()).toBe(404);
    await page.getByRole("link", { name: /Home page/ }).click();
    await expect(page).toHaveURL(/\/(ka|en)$/);
  });
}

test("switching language keeps the page and its filters", async ({ page }) => {
  await page.goto(`${BOWL}?x=1`);
  await page.getByRole("link", { name: "ქართული" }).click();
  await expect(page).toHaveURL(/\/ka\/recipes\/chicken-rice-bowl\?x=1$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ka");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("ბრინჯის ბოული ქათმით");
});

test("the menu links to all four starts", async ({ page, isMobile }) => {
  await page.goto(BOWL);
  const nav = page.getByRole("navigation", { name: "Main menu" });
  if (isMobile) {
    const button = page.getByRole("button", { name: "Menu" });
    await expect(nav).toBeHidden();
    await button.click();
    await expect(nav).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(nav).toBeHidden();
    await expect(button).toBeFocused();
    await button.click();
  }
  const links = await nav.getByRole("link").evaluateAll((all) => all.map((a) => a.getAttribute("href")));
  for (const start of ["recipes", "budget", "discounts", "at-home"]) expect(links).toContain(`/en/${start}`);
});

test("shows demo banner, draft mark and health in words", async ({ page }) => {
  await page.goto(BOWL);
  await expect(page.getByText("Demo prices, not real ones")).toBeVisible();
  await expect(page.getByText("Draft", { exact: true })).toBeVisible();
  await expect(page.getByText("Healthy", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/not medical advice/)).toBeVisible();
});

test("servings change amounts and both totals", async ({ page }) => {
  await page.goto(BOWL);
  const pay = page.getByTestId("pay-total");
  const used = page.getByTestId("used-total");
  const two = await bowlCost(2);
  await expect(pay).toHaveText(formatLari(two.pay));
  await expect(used).toContainText(formatLari(two.used));
  const more = page.getByRole("button", { name: "More servings" });
  await more.click();
  await more.click();
  const four = await bowlCost(4);
  await expect(pay).toHaveText(formatLari(four.pay));
  await expect(used).toContainText(formatLari(four.used));
  await expect(page.getByTestId("line-chicken")).toContainText("500 g");
  await expect(page.getByTestId("line-rice")).toContainText("300 g");
});

test("loose food shows its price per kilo and the price date appears once", async ({ page }) => {
  await page.goto(BOWL);
  await expect(page.getByTestId("line-cucumber")).toContainText("by weight, 3.00₾ per kg, Demo store C");
  await expect(page.getByTestId("line-egg")).toContainText("Egg, 1 pc × 2, Demo store C");
  await expect(page.getByText(/Prices seen on \d\d\.\d\d\.\d{4}/)).toHaveCount(1);
});

test("says how much water to use, at no cost", async ({ page }) => {
  await page.goto(BOWL);
  await expect(page.getByTestId("line-water")).toContainText("300 ml");
  await page.getByRole("button", { name: "More servings" }).click();
  await expect(page.getByTestId("line-water")).toContainText("450 ml");
  await expect(page.getByTestId("line-water")).not.toContainText("₾");
});

test("says how many servings the method is for and can switch to them", async ({ page }) => {
  await page.goto("/en/recipes/apple-pie");
  await expect(page.getByText("The steps and times are for 8 servings.")).toBeVisible();
  const whole = page.getByRole("button", { name: "Change to 8 servings, as in the method" });
  await whole.click();
  await expect(page.getByTestId("servings")).toHaveText("8");
  await expect(page.getByTestId("line-flour")).toContainText("300 g");
  await expect(whole).toHaveCount(0);
});

test("servings stay between 1 and 12", async ({ page }) => {
  await page.goto(BOWL);
  const less = page.getByRole("button", { name: "Fewer servings" });
  await less.click();
  await expect(less).toBeDisabled();
  await expect(page.getByTestId("line-lemon")).toContainText("0.25");
  const more = page.getByRole("button", { name: "More servings" });
  for (let i = 1; i < 12; i++) await more.click();
  await expect(more).toBeDisabled();
  await expect(page.getByTestId("servings")).toHaveText("12");
});

test("food at home lowers the totals and basics raise them", async ({ page }) => {
  await page.goto(BOWL);
  await page.getByRole("checkbox", { name: "I have this: Chicken fillet" }).check();
  await expect(page.getByTestId("pay-total")).toHaveText(formatLari((await bowlCost(2, ["chicken"])).pay));
  await page.getByRole("checkbox", { name: /Include basics/ }).check();
  await expect(page.getByTestId("pay-total")).toHaveText(formatLari((await bowlCost(2, ["chicken"], true)).pay));
});

test("a photo loads and names its photographer and licence", async ({ page }) => {
  await page.goto("/en/recipes/beef-kharcho");
  const photo = page.getByRole("img", { name: "Beef kharcho" });
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  const credit = page.locator("figcaption");
  await expect(credit).toContainText("A.Savin");
  await expect(credit).toContainText("cropped");
  await expect(credit.getByRole("link", { name: "CC BY-SA 3.0" })).toHaveAttribute("href", /creativecommons\.org\/licenses\/by-sa\/3\.0/);
});

test("a missing price is named and the total says from", async ({ page }) => {
  await page.goto("/en/recipes/hummus");
  await expect(page.getByTestId("missing")).toContainText("Tahini");
  await expect(page.getByTestId("pay-total")).toHaveText(/^from \d/);
});

test("nothing is wider than the screen", async ({ page }) => {
  await page.goto("/ka/recipes/tomato-cucumber-walnut");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
