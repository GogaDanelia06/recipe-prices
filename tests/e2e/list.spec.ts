import { expect, test, type Page } from "@playwright/test";
import { getCatalog, getRecipes } from "@/data";
import { costOf } from "@/domain/cost";
import { combineNeeds, EMPTY_LIST, groupByStore, type SavedRecipe } from "@/domain/list";
import { formatLari } from "@/domain/money";
import { tbilisiDate } from "@/domain/offers";

const BOWL = "chicken-rice-bowl";
const CAESAR = "chicken-caesar";
const entry = (recipeId: string, servings = 2, owned: string[] = []): SavedRecipe => ({ recipeId, servings, owned });

async function expected(recipes: SavedRecipe[], removed: string[] = []) {
  const [all, catalog] = await Promise.all([getRecipes(), getCatalog()]);
  for (const { recipeId } of recipes) if (!all.some((r) => r.id === recipeId)) throw new Error(`${recipeId} is missing`);
  return costOf(combineNeeds({ ...EMPTY_LIST, recipes, removed }, all, catalog), catalog, tbilisiDate(new Date()));
}

async function add(page: Page, id: string) {
  await page.goto(`/en/recipes/${id}`);
  await page.getByRole("button", { name: "Add to shopping list" }).click();
  await expect(page.getByRole("button", { name: "In your shopping list" })).toBeVisible();
}

async function openList(page: Page) {
  await page.getByRole("banner").getByRole("link", { name: /^Shopping list/ }).click();
  await expect(page).toHaveURL(/\/en\/list$/);
}
const total = (page: Page) => page.getByTestId("list-total");

test("an empty list leads to the recipes", async ({ page }) => {
  await page.goto("/en/list");
  await expect(page.getByRole("heading", { name: "Your list is empty" })).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "Choose a recipe" }).click();
  await expect(page).toHaveURL(/\/en\/recipes$/);
});

test("adding a recipe again updates its servings", async ({ page }) => {
  await add(page, BOWL);
  await page.getByRole("button", { name: "More servings" }).click();
  await page.getByRole("checkbox", { name: "I have this: Rice" }).check();
  await page.getByRole("button", { name: "Update shopping list" }).click();
  await openList(page);
  await expect(page.getByTestId("list-recipe")).toHaveCount(1);
  await expect(page.getByTestId("list-recipe")).toContainText("3 servings");
  await expect(total(page)).toHaveText(formatLari((await expected([entry(BOWL, 3, ["rice"])])).pay));
});

test("combines two recipes by store and survives a reload", async ({ page }) => {
  await add(page, BOWL);
  await openList(page);
  await expect(page.getByText(/combined/)).toHaveCount(0);
  await add(page, CAESAR);
  await openList(page);
  const cost = await expected([entry(BOWL), entry(CAESAR)]);
  const groups = groupByStore(cost);
  await page.reload();
  await expect(page.getByTestId("list-recipe")).toHaveCount(2);
  await expect(page.getByRole("banner").getByRole("link", { name: "Shopping list: 2 recipes" })).toBeVisible();
  await expect(page.getByTestId("store")).toHaveCount(groups.length);
  await expect(page.getByTestId("store").first()).toContainText(formatLari(groups[0]!.pay));
  await expect(page.getByTestId("store-count")).toContainText(`${groups.length} stores`);
  await expect(page.getByText(/combined/)).toBeVisible();
  await expect(total(page)).toHaveText(formatLari(cost.pay));
});

test("ticking keeps the total, removing lowers it, and removed food can come back", async ({ page }) => {
  await add(page, BOWL);
  await openList(page);
  const full = formatLari((await expected([entry(BOWL)])).pay);
  await page.getByRole("checkbox", { name: /Chicken fillet/ }).check();
  await expect(total(page)).toHaveText(full);
  await page.reload();
  await expect(page.getByRole("checkbox", { name: /Chicken fillet/ })).toBeChecked();
  await page.getByRole("button", { name: "Remove Chicken fillet" }).click();
  await expect(total(page)).toHaveText(formatLari((await expected([entry(BOWL)], ["chicken"])).pay));
  await page.getByRole("button", { name: /Bring back removed/ }).click();
  await expect(total(page)).toHaveText(full);
});

test("removing the last recipe empties the list", async ({ page }) => {
  await add(page, BOWL);
  await openList(page);
  await page.getByRole("button", { name: "Remove Chicken rice bowl" }).click();
  await expect(page.getByRole("heading", { name: "Your list is empty" })).toBeVisible();
});

test("food without a price is listed apart", async ({ page }) => {
  await add(page, "hummus");
  await openList(page);
  await expect(page.getByTestId("no-price")).toContainText("Tahini");
  await expect(total(page)).toHaveText(/^from \d/);
});

test("a damaged list keeps what is still usable", async ({ page }) => {
  await page.goto("/en/list");
  await page.evaluate((good) => localStorage.setItem("shopping-list", JSON.stringify({ version: 1, recipes: [{ ...good, recipeId: "gone" }, good], ticked: 5 })), entry(BOWL));
  await page.reload();
  await expect(page.getByTestId("list-recipe")).toHaveCount(1);
  await page.evaluate(() => localStorage.setItem("shopping-list", "{oops"));
  await page.reload();
  await expect(page.getByRole("heading", { name: "Your list is empty" })).toBeVisible();
});

test("works until closed when the browser blocks storage", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new DOMException("blocked", "SecurityError"); } }));
  await add(page, BOWL);
  await openList(page);
  await expect(total(page)).toHaveText(formatLari((await expected([entry(BOWL)])).pay));
});

test("shows the demo label and fits the screen", async ({ page }) => {
  await add(page, BOWL);
  await page.goto("/ka/list");
  await expect(page.getByTestId("list-recipe")).toHaveCount(1);
  await expect(page.getByText("დემო ფასებია და არა ნამდვილი")).toBeVisible();
  const spare = await page.getByRole("banner").evaluate((bar) => bar.getBoundingClientRect().right - Math.max(...[...bar.children].map((c) => c.getBoundingClientRect().right)));
  expect(spare).toBeGreaterThanOrEqual(5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
