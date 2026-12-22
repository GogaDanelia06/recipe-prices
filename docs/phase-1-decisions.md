# Phase 1: decisions and small open points

## Decisions made while building

Each line says what was decided, why, and what it costs if it was wrong.

- **Task 1:** typecheck runs plain tsc until Task 6 — next typegen needs an app folder — no cost
- **Task 4:** nutrition is taken from the USDA SR Legacy table, owner approved the download; Georgian foods missing there use the nearest USDA food, marked 'closest match' in source — cost if wrong: slightly off estimates
- **Task 4:** calorie sanity check uses 80%, not 90%, of 4xprotein+9xfat — USDA uses lower energy factors for mushrooms, cocoa and spices — a typing mistake under 20% would slip through, but values are generated, not typed
- **Task 4:** USDA has no sugar value for buckwheat, red lentils and dill; stored as 0 — real values are about 0-2 g — negligible effect on labels
- **Task 5:** added three health rules (plants -1, deep fried +2, high sugar never healthy) — plan asks for rule changes when labels look clearly wrong — if the owner disagrees, change constants in health.ts and the spec
- **Task 6:** price date shown once per recipe (oldest one) instead of per product — same information, far less clutter — if stores differ in phase 2 the oldest date is still honest
- **Task 6:** 404 page is bilingual and unknown addresses go through a catch-all route — Next's global 404 is still experimental — no cost
- **Task 7:** page tests were run only after the page existed (unit tests were red first; the later layout test was red first) — the page and its tests were written in one step — cost if wrong: a page test that cannot fail would go unnoticed, so the final reviewer should check them
- **Task 7:** 3D canvas test waits up to 20 s instead of 5 s — software 3D drawing is slow under load; trace showed WebGL running, 8/8 on repeat — cost if wrong: a slow scene start would not fail this test, so Task 10 must measure load speed
- **Task 8:** food at home shows only recipes that buy at least one chosen food — otherwise the cheapest dish came first even when it used none of it — cost if wrong: one filter to remove
- **Task 8:** recipe pages accept ?servings= and ?have= — the opened recipe shows the same price as its card — cost if wrong: two small inputs to remove
- **Task 8:** discounts and the food list leave out small basics and optional extras — they never change a total — cost if wrong: a discount on oil is not shown for recipes that use a spoonful
- **Task 8:** "clear filters" is a link, not a button — it goes to an address and works without JavaScript — no cost
- **Task 9:** removed food can be brought back with one button — a wrong tap would otherwise need the recipe added again — cost if wrong: one button to remove
- **Task 9:** adding or updating a recipe brings back food it needs that was ticked or removed — it has to be bought again — cost if wrong: a tick made earlier must be repeated
- **Task 9:** the known recipe ids come from one provider in the layout — a page that knew only its own recipe would delete the others when saving — no cost
- **Task 10:** FiraGO is cut to Latin and Georgian and kept in src/fonts — the full files were 1 MB and delayed the 3D bowl to 13 s on slow 4G, now 4.5 s — cost if wrong: a new character needs `npm run fonts`, and a test catches it
- **Task 10:** speed was measured in a browser with 4x CPU slowdown on this Mac's graphics chip (headline 0.9 s, 60 fps) — a real phone has a weaker one — the owner still needs to try a real phone
- **Final:** the reviewer rated "approving a recipe breaks the tests" and "adding a dish un-ticks food you have" Minor; both were fixed — the first blocks the owner's next step, the second makes people buy food twice — no cost
- **Final:** recipes still open at 2 servings and offer a button for the method's own size — cards compare at 2 — cost if wrong: one default to change
- **Final:** a discount links to the smallest size (2 to 12 servings) at which that pack is the one to buy; products with none are hidden — cost if wrong: a few discounts are not listed

## Small points the review found, not fixed

- Six cheapest dishes on the home page: the test checks only the count and the order, not that they are the cheapest.
- The test for the page without JavaScript does not check the button, and the four starts are checked as present, not as visible.
- Large sizes can need a lot of a basic (Greek salad for 12 uses 180 ml of olive oil), and it still counts as a small amount. The shopping list cannot include basics in its total.
- When a price is missing, "you pay" says "from" but "this dish uses" does not.
- "Bring back removed" can do nothing if the only dish using that food was removed too.
- Lobio shows 110 minutes but also needs an overnight soak. Fried chicken takes longer than the 60 minutes shown. Ostri is called spicy but has no hot pepper.
- English says "1 servings" on the recipe page. The "page not found" page always starts in Georgian.
- If drafts are hidden before the chicken rice bowl is approved, the home page will not open.
- Two lockfiles were saved (npm and pnpm). Since 2026-12-22 the project uses only pnpm; `trial/` still has its own npm lockfile.
