import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const LIST = JSON.stringify({
  version: 1,
  recipes: [{ recipeId: "chicken-rice-bowl", servings: 2, owned: [] }, { recipeId: "hummus", servings: 4, owned: ["lemon"] }],
  ticked: ["rice"],
  removed: ["basil"],
});
const PAGES = [
  "", "/recipes", "/recipes?meal=dessert&health=healthy&time=15&price=10", "/recipes/chicken-rice-bowl", "/recipes/hummus",
  "/budget", "/budget?amount=abc", "/budget?amount=1", "/discounts", "/at-home", "/at-home?have=chicken,rice", "/list", "/nowhere",
];

test.use({ launchOptions: { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] } });

for (const lang of ["ka", "en"]) {
  for (const path of PAGES) {
    test(`/${lang}${path} is usable at every width`, async ({ page, isMobile }) => {
      test.setTimeout(60_000);
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error" && !(path === "/nowhere" && message.text().includes("404"))) errors.push(message.text());
      });
      await page.addInitScript((list) => localStorage.setItem("shopping-list", list), LIST);

      for (const width of isMobile ? [375] : [768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${lang}${path}`);
        await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
        await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
        if (path === "/list") await expect(page.getByTestId("list-total")).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `sideways scrolling at ${width}`).toBeLessThanOrEqual(0);

        if (/\d₾/.test(await page.getByRole("main").innerText())) {
          await expect(page.getByText(lang === "ka" ? "დემო ფასებია და არა ნამდვილი" : "Demo prices, not real ones").first()).toBeVisible();
        }
        const { violations } = await new AxeBuilder({ page }).analyze();
        const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        expect(serious.map((v) => `${v.id} at ${width}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 4).join(" | ")}`)).toEqual([]);
      }
      expect(errors).toEqual([]);
    });
  }
}
