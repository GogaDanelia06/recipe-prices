import { expect, test } from "@playwright/test";
import { getCatalog, getRecipe } from "@/data";
import { costOf, needsFor } from "@/domain/cost";
import { formatLari } from "@/domain/money";
import { tbilisiDate } from "@/domain/offers";

test.use({ launchOptions: { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] } });

async function bowlTotal() {
  const catalog = await getCatalog();
  const recipe = await getRecipe("chicken-rice-bowl");
  if (!recipe) throw new Error("bowl is missing");
  return formatLari(costOf(needsFor(recipe, 2, catalog), catalog, tbilisiDate(new Date())).pay);
}

test("the headline does not wait for the 3D scene", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://localhost:3101/en");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await context.close();
});

test("building the dish ends on its real price and can be replayed", async ({ page }) => {
  // The test browser draws 3D on the processor, which is slow while other tests run.
  test.setTimeout(60_000);
  await page.goto("/en");
  await expect(page.locator("canvas")).toBeVisible({ timeout: 20_000 });
  await page.getByRole("button", { name: "Build this dish" }).click();
  await expect(page.getByTestId("hero-total")).toHaveText(await bowlTotal(), { timeout: 20_000 });
  await expect(page.getByRole("link", { name: "Open the recipe" })).toHaveAttribute("href", "/en/recipes/chicken-rice-bowl");
  await page.getByRole("button", { name: "Watch again" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});

test("offers four starts and the six cheapest complete recipes", async ({ page }) => {
  await page.goto("/en");
  for (const start of ["recipes", "budget", "discounts", "at-home"]) {
    await expect(page.locator(`main a[href="/en/${start}"]`).first()).toBeAttached();
  }
  const prices = await page.getByTestId("card-price").allTextContents();
  expect(prices).toHaveLength(6);
  const values = prices.map((p) => Number(p.replace("₾", "")));
  expect(values).toEqual([...values].sort((a, b) => a - b));
  await expect(page.getByText("Demo prices, not real ones").first()).toBeVisible();
});

test("reduced motion shows the finished bowl without a long scroll", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto("http://localhost:3101/en");
  await expect(page.getByTestId("hero-total")).toHaveText(await bowlTotal());
  await expect(page.getByTestId("hero-total")).toBeVisible();
  const height = await page.getByTestId("hero").evaluate((el) => el.getBoundingClientRect().height);
  expect(height).toBeLessThan(1300);
  await context.close();
});

test("without 3D a picture of the bowl is shown", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      return type.startsWith("webgl") ? null : Reflect.apply(original, this, [type, ...rest]);
    } as typeof original;
  });
  await page.goto("/en");
  const still = page.getByTestId("hero-still");
  await expect(still).toBeVisible();
  expect(await still.evaluate(async (img: HTMLImageElement) => { await img.decode(); return img.naturalWidth; })).toBeGreaterThan(0);
  await expect(page.getByTestId("hero-total")).toHaveText(await bowlTotal());
});

test("the still version keeps its text apart and off the dark shape", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ka");
  await expect(page.getByTestId("hero")).toHaveAttribute("data-still", "true");
  const gaps = await page.getByTestId("hero").evaluate((hero) => {
    const box = (selector: string) => hero.querySelector(selector)!.getBoundingClientRect();
    const total = box("[data-testid=hero-total]");
    const shape = [...hero.querySelectorAll<SVGPathElement>("svg path")].find((path) => path.getBoundingClientRect().width > 0)!;
    const toShape = shape.getScreenCTM()!.inverse();
    const corner = new DOMPoint(total.right, total.bottom).matrixTransform(toShape);
    return { text: box("h2").top - box("h1 + p").bottom, covered: shape.isPointInFill(corner) };
  });
  expect(gaps.text).toBeGreaterThan(24);
  expect(gaps.covered).toBe(false);
});

test.describe("on small phones", () => {
  for (const [width, height] of [[360, 640], [390, 664], [375, 812]] as const) {
    test(`the finished price is readable at ${width}×${height}`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize({ width, height });
      await page.goto("/ka");
      await expect(page.locator("canvas")).toBeVisible({ timeout: 20_000 });
      await page.getByRole("button", { name: "ააწყვე ეს კერძი" }).click();
      await expect(page.getByTestId("hero-total")).toHaveText(await bowlTotal(), { timeout: 20_000 });
      const room = await page.getByTestId("hero").evaluate((hero) => {
        const shape = [...hero.querySelectorAll("svg path")].map((p) => p.getBoundingClientRect()).find((box) => box.width > 0)!;
        const links = hero.querySelector("a[href*=chicken]")!.getBoundingClientRect();
        const canvas = hero.querySelector("canvas")!.getBoundingClientRect();
        return { gap: shape.top - links.bottom, size: canvas.bottom - shape.top };
      });
      expect(room.gap).toBeGreaterThanOrEqual(0);
      expect(room.size).toBeGreaterThan(140);
    });
  }

  test("a phone on its side gets the still version", async ({ page }) => {
    await page.setViewportSize({ width: 740, height: 360 });
    await page.goto("/ka");
    await expect(page.getByTestId("hero")).toHaveAttribute("data-still", "true");
  });
});

test("nothing is wider than the screen", async ({ page }) => {
  await page.goto("/ka");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("the price note never covers the link to the recipe", async ({ page }) => {
  test.setTimeout(90_000);
  for (const height of [667, 720, 869]) {
    await page.setViewportSize({ width: page.viewportSize()!.width, height });
    await page.goto("/ka");
    // The bill slides into place only when the dish is being built.
    await expect(async () => {
      await page.getByTestId("hero").evaluate((hero: HTMLElement) => scrollTo(0, hero.offsetTop + hero.offsetHeight - innerHeight));
      await expect(page.getByRole("link", { name: "რეცეპტის ნახვა" })).toBeVisible({ timeout: 1000 });
      await expect(page.locator('[data-building="true"]')).toBeAttached({ timeout: 1000 });
    }).toPass({ timeout: 20_000 });
    await page.waitForTimeout(800);
    const apart = await page.getByTestId("hero").evaluate((hero) => {
      const link = hero.querySelector('a[href$="chicken-rice-bowl"]')!.getBoundingClientRect();
      const note = [...hero.querySelectorAll("p")].at(-1)!.getBoundingClientRect();
      return link.bottom <= note.top || link.top >= note.bottom || link.right <= note.left || link.left >= note.right;
    });
    expect(apart, `at height ${height}`).toBe(true);
  }
});
