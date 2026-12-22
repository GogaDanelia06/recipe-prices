import { defineConfig } from "@playwright/test";

const url = "http://localhost:3101";

// Page tests use the invented prices, because real ones change every day.
process.env.DEMO_PRICES = "1";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 4,
  reporter: "line",
  use: { baseURL: url, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true } },
  ],
  webServer: { command: "pnpm build && pnpm exec next start --port 3101", url: `${url}/ka`, timeout: 120_000, reuseExistingServer: false },
});
