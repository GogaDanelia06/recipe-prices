# Recipe Prices Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Georgian and English recipe website that shows what each dish costs, where to buy it and how healthy it is, using demo prices.

**Architecture:** Typed data files feed one data layer (`src/data/index.ts`). Cost, health and search rules are plain functions in `src/domain/` that know nothing about pages. Next.js pages read the data layer on the server; small client components recalculate when a visitor changes something.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, CSS Modules, Zod 4, Vitest 5, Playwright, Three.js with React Three Fiber 9, FiraGO font.

**Spec:** `docs/superpowers/specs/2026-12-22-recipe-prices-design.md`

## Global Constraints

- The app lives in the root of `recipe-prices`. `trial/` is a visual reference only: never import from it, and exclude it from TypeScript, ESLint and Vitest.
- `monolith-front` is never touched.
- Money is whole tetri (`399` = `3.99₾`) everywhere except on screen, where it is shown as `12.40₾`.
- Every visible text exists in `ka` and `en`. Georgian is the default. Addresses are `/ka/...` and `/en/...`.
- Demo stores are named only "Demo store A", "B" and "C". No real store names, logos or prices.
- Every page showing a price shows the demo banner. Every page has `noindex`.
- Offers are valid through their end date and for 7 days after the day they were seen, in the `Asia/Tbilisi` time zone.
- Basics are left out of totals up to 30 g or 30 ml per recipe, judged at the recipe's own number of servings.
- Card prices, default sorting and "food at home" use the pay-at-the-store total for 2 servings.
- Health is always shown as text, not only color. Numbers are called estimates.
- All pages work at 375 px width, with a keyboard, and with reduced motion.
- Look: tokens, font and shapes come from `trial/src/styles.css`.

## Review Focus

1. A budget typed as `15,5`, `0`, `-3`, `abc` or left empty: comma works as a decimal, the rest shows a short hint and never a crash or an empty page. (Task 8)
2. A saved shopping list that is damaged or names a recipe that no longer exists: valid parts are kept, the rest is dropped silently. (Task 9)
3. Servings that produce part of an egg (1.5 eggs): the used cost is for 1.5, the paid cost is for 2, and the amount reads `1.5`. (Task 2)
4. One recipe uses oil as a basic and another uses 200 ml: the shopping list buys the full combined amount once. (Task 9)
5. An offer ending today, viewed at 23:59 and 00:01 in Tbilisi: valid, then expired. (Task 2)

## File Map

| Path | Responsibility |
|---|---|
| `src/domain/types.ts` | Shared data types |
| `src/domain/money.ts`, `offers.ts`, `cost.ts` | Formatting, valid offers, choosing products and totals |
| `src/domain/health.ts` | Nutrition and label |
| `src/domain/discover.ts` | Filters, sorting, budget, discounts, food at home |
| `src/domain/list.ts` | Combining recipes into a shopping list |
| `src/data/schema.ts` | Zod checks and cross-reference validation |
| `src/data/ingredients.ts`, `products.ts`, `offers.ts`, `recipes/*.ts` | Content |
| `src/data/index.ts` | The only door pages use to reach data |
| `src/i18n/` | Dictionaries, language helpers |
| `src/app/[lang]/...` | Pages |
| `src/components/` | Shared interface parts |
| `src/components/hero/` | The 3D home scene |
| `tests/e2e/` | Playwright journeys |

---

### Task 1: Project, types and data validation

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.ts`, `.gitignore`, `src/domain/types.ts`, `src/data/schema.ts`
- Test: `src/data/schema.test.ts`

**Interfaces produced:**

```ts
type Lang = "ka" | "en";
type Text = Record<Lang, string>;
type Unit = "g" | "ml" | "pc";
type Meal = "breakfast" | "soup" | "main" | "salad" | "snack" | "dessert";
interface Nutrition { kcal: number; protein: number; fat: number; saturated: number; sugar: number; salt: number } // per 100 g
interface Ingredient { id: string; name: Text; unit: Unit; gramsPerUnit: number; nutrition: Nutrition; source: string; basic: boolean; water?: true }
interface RecipeIngredient { ingredientId: string; amount: number; optional?: true; eatenShare?: number } // eatenShare: frying oil
interface Photo { src: string; author: string; license: string; url: string }
interface Recipe { id: string; name: Text; description: Text; steps: Text[]; photo?: Photo; minutes: number; servings: number; meal: Meal; status: "draft" | "approved"; ingredients: RecipeIngredient[] }
interface Store { id: "a" | "b" | "c"; name: Text; demo: true }
interface Product { id: string; name: Text; brand?: string; barcode?: string; packSize: number; unit: Unit; soldBy: "pack" | "weight" }
interface Offer { productId: string; storeId: Store["id"]; price: number; oldPrice?: number; seenOn: string; endsOn?: string; url?: string } // dates: YYYY-MM-DD
interface Match { productId: string; ingredientId: string; status: "suggested" | "approved" | "rejected" }
interface Catalog { ingredients: Ingredient[]; stores: Store[]; products: Product[]; offers: Offer[]; matches: Match[] }
function validateData(catalog: Catalog, recipes: Recipe[]): string[] // problems; empty when valid
```

- [ ] **Step 1:** Run `git init -b main`. Set up Next.js 16 with TypeScript strict mode, ESLint and Vitest. `next.config.ts` redirects `/` to `/ka` (not permanent). Scripts: `dev` (port 3100), `build`, `lint`, `typecheck`, `test`, `e2e`. Ignore `node_modules`, `.next`, `trial/node_modules`, `trial/dist`, `test-results`.
- [ ] **Step 2:** Write failing tests. Starting from one small valid fixture, each change must produce exactly one problem that names the item: empty Georgian name, recipe with an unknown ingredient, match with an unknown product, product unit different from its ingredient's unit, duplicate id, `oldPrice` not above `price`, price that is not a whole number, `amount` of 0. The untouched fixture returns `[]`.
- [ ] **Step 3:** Run `npm test`. Expected: FAIL, `validateData` missing.
- [ ] **Step 4:** Implement the types and `validateData` (Zod for shapes, plain loops for references).
- [ ] **Step 5:** Run `npm test && npm run typecheck && npm run lint`. Expected: all pass.
- [ ] **Step 6:** Commit `chore: set up project, data types and validation`, including `docs/` and the `trial/` source.

### Task 2: Cost calculation

**Files:**
- Create: `src/domain/money.ts`, `src/domain/offers.ts`, `src/domain/cost.ts`
- Test: `src/domain/money.test.ts`, `src/domain/offers.test.ts`, `src/domain/cost.test.ts`

**Interfaces**
- Consumes: Task 1 types.
- Produces:

```ts
function formatLari(tetri: number): string            // 1240 -> "12.40₾"
function parseLari(input: string): number | null      // "15,5" -> 1550
function tbilisiDate(now: Date): string               // YYYY-MM-DD
function isValidOffer(offer: Offer, today: string): boolean
interface Need { ingredientId: string; amount: number; kind: "buy" | "basic" | "optional" | "owned" }
interface Choice { product: Product; offer: Offer; packs: number | null; pay: number; used: number } // packs null when sold by weight
interface CostLine { need: Need; choice: Choice | null }
interface Cost { lines: CostLine[]; pay: number; used: number; missing: string[] } // ids of "buy" needs with no offer
function needsFor(recipe: Recipe, servings: number, catalog: Catalog, owned?: ReadonlySet<string>): Need[]
function chooseProduct(ingredientId: string, amount: number, catalog: Catalog, today: string): Choice | null
function costOf(needs: Need[], catalog: Catalog, today: string, includeBasics?: boolean): Cost
```

- [ ] **Step 1:** Write failing tests with these values:

| Case | Expected |
|---|---|
| Need 300 g; 500 g pack at 400 | packs 1, pay 400, used 240 |
| Need 600 g; same pack | packs 2, pay 800, used 480 |
| Need exactly 500 g; same pack | packs 1 |
| Need 250 g; by weight at 480 per 1000 g | packs null, pay 120, used 120 |
| Need 300 g; 500 g at 400, or 1000 g at 400 | picks 1000 g |
| Need 300 g; 500 g at 400, or 1000 g at 600 | picks 500 g (less paid) |
| Need 1.5 pieces; sold singly at 45 | packs 2, pay 90, used 68 |
| Match is `suggested` or `rejected` | product is never chosen |
| `endsOn` 2026-12-22 at `2026-12-22T19:59:00Z` | valid (23:59 in Tbilisi) |
| Same offer at `2026-12-22T20:01:00Z` | expired |
| `seenOn` 7 days ago / 8 days ago | valid / expired |
| 10 g salt; 30 ml oil; 31 ml oil | basic; basic; buy |
| 30 ml oil in a recipe for 2, shown for 6 | still basic |
| Basics with `includeBasics` true | priced and in the totals |
| Water | never in lines, totals or missing |
| Optional or owned ingredient | in lines, not in totals or missing |
| One ingredient without an offer | id is in `missing`; other prices still add up |
| `parseLari` of `15`, `15,5`, `15.50` | 1500, 1550, 1550 |
| `parseLari` of ``, `0`, `-3`, `abc` | null |

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, functions missing.
- [ ] **Step 3:** Implement. Subtract `1e-9` before rounding packs up, so 500/500 stays 1. Round `pay` and `used` per line to whole tetri. When both pay and unit price are equal, choose by product id so results never change between visits.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: calculate recipe costs`.

### Task 3: Health label

**Files:**
- Create: `src/domain/health.ts`
- Test: `src/domain/health.test.ts`

**Interfaces**
- Consumes: Task 1 types.
- Produces:

```ts
type HealthLabel = "healthy" | "normal" | "junk";
interface HealthReason { id: "fat" | "saturated" | "sugar" | "salt" | "calories" | "protein"; points: number; value: number }
interface Health { label: HealthLabel; points: number; perServing: Nutrition; per100: Nutrition; reasons: HealthReason[] }
function healthFromTotals(per100: Nutrition, perServing: Nutrition, servingGrams: number): Health
function healthOf(recipe: Recipe, ingredients: Ingredient[]): Health
```

- [ ] **Step 1:** Write failing tests. For each nutrient use the exact limits from spec section 7: fat 3 / 3.1 / 17.5 / 17.6 gives 0 / 1 / 1 / 2, and the same pattern for saturated fat (1.5, 5), sugar (5, 22.5) and salt (0.3, 1.5). Also: a 300 g serving with 21.1 g fat gets 2 fat points, a 90 g serving does not; 800 kcal adds 0 and 801 adds 1; protein at 20% of calories subtracts 1 and at 19.9% subtracts 0; totals of 2, 3, 5 and 6 give healthy, normal, normal and junk; adding water to a recipe changes nothing; `eatenShare: 0.1` counts 10% of the oil; optional ingredients are not counted; basics are counted.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement. Protein calories are grams × 4. `reasons` holds only entries whose points are not 0.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: add health label`.

### Task 4: Demo catalog

**Files:**
- Create: `src/data/ingredients.ts`, `src/data/products.ts`, `src/data/offers.ts`
- Test: `src/data/catalog.test.ts`

**Interfaces produced:** `ingredients: Ingredient[]`, `stores: Store[]`, `products: Product[]`, `matches: Match[]`, and `demoOffers(today: string): Offer[]`.

Demo offers are written as "seen N days ago" and "ends in N days", then turned into dates from `today`. Fixed dates would make every demo price expire after a week.

- [ ] **Step 1:** List every ingredient used by the 30 recipes in Task 5. Record nutrition from USDA FoodData Central, with `source` as `USDA FDC <id>`. If a Georgian product is not there, use `Label: <product>`. Never fill a value from memory.
- [ ] **Step 2:** Write failing tests: `validateData` returns `[]`; every `source` matches `/^(USDA FDC \d+|Label: .+)$/`; kcal is at least 90% of `4×protein + 9×fat` and saturated fat is never above fat (catches typing mistakes); for `today` = 2026-12-22 and 2027-06-01 the offers contain at least one of each awkward case: expired, ingredient without an offer, sold by weight, two offers with equal pay, and a discount.
- [ ] **Step 3:** Run `npm test`. Expected: FAIL.
- [ ] **Step 4:** Write the data: at least two products for each common ingredient, spread over the three demo stores, with invented but believable prices. Leave exactly one non-basic ingredient without any valid offer, and not one from the chicken rice bowl, because the home page needs its full total.
- [ ] **Step 5:** Run `npm test`. Expected: PASS. Commit `feat: add demo catalog`.

### Task 5: Thirty draft recipes and the data layer

**Files:**
- Create: `src/data/recipes/{breakfast,soup,main,salad,snack,dessert}.ts`, `src/data/index.ts`, `docs/recipe-review.md`
- Test: `src/data/recipes.test.ts`

**Interfaces**
- Consumes: Tasks 1 to 4.
- Produces:

```ts
function getCatalog(now?: Date): Promise<Catalog>
function getRecipes(): Promise<Recipe[]>          // drafts included only while SHOW_DRAFTS is true
function getRecipe(id: string): Promise<Recipe | null>
function catalogFor(catalog: Catalog, ingredientIds: string[]): Catalog // smaller copy for client components
```

| Meal | Recipes |
|---|---|
| Breakfast | Herb omelette; oat porridge with apple; chirbuli; pancakes with honey |
| Soup | Beef kharcho; chikhirtma; lentil soup; pumpkin soup |
| Main | Chicken rice bowl; lobio; ostri; buckwheat with mushrooms; pasta with tomato sauce; baked trout with potatoes; burger with fries; fried chicken |
| Salad | Tomato and cucumber salad with walnuts; Greek salad; tuna and bean salad; chicken Caesar |
| Snack | Imeretian khachapuri; badrijani with walnuts; spinach pkhali; hummus; hot dog; homemade fries |
| Dessert | Yogurt with fruit; pelamushi; apple pie; chocolate brownies |

- [ ] **Step 1:** Write failing tests: 30 recipes with unique ids; at least 3 per meal; each health label appears at least 3 times; both languages filled in; at least 3 steps each; all start as `draft`; the chicken rice bowl has the eight ingredients shown in the trial.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Write the recipes in original words, with the Georgian text written as Georgian rather than translated line by line. Any raw meat, egg or fish recipe states how to tell it is cooked. Read each recipe once more to confirm that every food named in its steps is in its ingredient list.
- [ ] **Step 4:** Print every recipe's label and points. If a label looks clearly wrong, change the rule in Task 3 with its tests and the spec, never the single recipe.
- [ ] **Step 5:** Write `docs/recipe-review.md`: one row per recipe with taste, amounts, steps, Georgian text and an approval box for the owner.
- [ ] **Step 6:** Run `npm test`. Expected: PASS. Commit `feat: add draft recipes and data layer`.

### Task 6: Page frame, languages and recipe page

**Files:**
- Create: `src/i18n/dictionary.ts`, `src/i18n/lang.ts`, `src/app/[lang]/layout.tsx`, `src/app/[lang]/not-found.tsx`, `src/app/[lang]/recipes/[id]/page.tsx`, `src/app/globals.css`, and in `src/components/`: `Header`, `DemoBanner`, `HealthBadge`, `RecipeImage`, `RecipeCalculator` (each `.tsx` with a `.module.css`)
- Test: `tests/e2e/recipe.spec.ts`

**Interfaces**
- Consumes: `getRecipe`, `getCatalog`, `catalogFor`, `needsFor`, `costOf`, `healthOf`, `formatLari`.
- Produces: `isLang(value: string): value is Lang`, `t(lang: Lang): Dictionary`, `<HealthBadge label lang />`, `<RecipeImage recipe lang />` (photo with credit, or the illustration), `<DemoBanner lang />`.

- [ ] **Step 1:** Install Playwright's Chromium test browser (ask the owner first, it is a download). Write failing tests, at 1440 px and 375 px: `/` opens `/ka`; `<html lang>` matches the address; an unknown language or recipe gives a 404 page with a link home; the language switch keeps the path and the filters; the phone menu opens, closes with Escape and links to all four starts (those pages arrive in Task 8, so check only the addresses); `noindex` and the demo banner are present. On the chicken rice bowl: changing servings from 2 to 4 changes amounts, packs and both totals to the values from `costOf`; servings stay between 1 and 12; "I have this" lowers both totals; the basics switch raises them; a recipe with a missing price shows "from" and the ingredient's name; a draft shows its "Draft" mark.
- [ ] **Step 2:** Run `npm run e2e`. Expected: FAIL.
- [ ] **Step 3:** Implement. Render pages on each request, so expired offers disappear on time. `RecipeCalculator` is a client component that receives only the needed part of the catalog and the server's `today`. The page also shows the health reasons, nutrition per serving, "estimate, not medical advice", and the date each price was seen.
- [ ] **Step 4:** Run `npm run e2e && npm test && npm run lint && npm run typecheck`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: add recipe page in two languages`.

### Task 7: Home page with the 3D bowl

**Files:**
- Create: `src/app/[lang]/page.tsx`, `src/components/RecipeCard.tsx`, `src/components/hero/{Hero,Scene}.tsx`, `src/components/hero/{arrangement,food,textures,timeline,random}.ts`, `public/hero-still.webp`
- Test: `src/components/hero/timeline.test.ts`, `tests/e2e/home.spec.ts`

**Interfaces**
- Consumes: Task 6 components, `costOf`, `healthOf`.
- Produces: `<RecipeCard summary lang />`, where `summary` is the `RecipeSummary` type created here in `src/domain/discover.ts`:

```ts
interface RecipeSummary { recipe: Recipe; health: Health; cost: Cost } // cost for the servings asked for
function summarize(recipes: Recipe[], catalog: Catalog, today: string, servings?: number): RecipeSummary[] // default 2
```

- [ ] **Step 1:** Write failing tests. Timeline: nothing has landed at 0, all 8 at 1, and the count never goes down between. Page: the headline and button are visible before the 3D file loads; the total shown at the end equals `costOf` for the bowl; the four starts link to the right addresses; six cheapest complete recipes are listed; reduced motion shows the finished bowl and full list with no long scroll; with WebGL switched off, `hero-still.webp` is shown.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Port the approved scene from `trial/src`. Prices, discounts and calories come from the data layer, not from constants. The scene loads after the text, stops when off screen, and phones get about half the rice grains and chickpeas.
- [ ] **Step 4:** Save `hero-still.webp` from the finished scene.
- [ ] **Step 5:** Run all checks and compare with the trial at 1440 px and 375 px. Expected: PASS and the same look.
- [ ] **Step 6:** Commit `feat: add home page`. **Stop: the owner reviews the home and recipe pages before Task 8.**

### Task 8: Four ways to start

**Files:**
- Modify: `src/domain/discover.ts`
- Create: `src/app/[lang]/{recipes,budget,discounts,at-home}/page.tsx`, `src/components/{RecipeFilters,BudgetForm,IngredientPicker}.tsx`
- Test: `src/domain/discover.test.ts`, `tests/e2e/discover.spec.ts`

**Interfaces**
- Consumes: `RecipeSummary`, `summarize`, `parseLari`, `RecipeCard`.
- Produces:

```ts
interface Filters { health?: HealthLabel; meal?: Meal; maxPrice?: number; maxMinutes?: number }
type Sort = "cheapest" | "healthiest" | "quickest";
function filterRecipes(all: RecipeSummary[], filters: Filters): RecipeSummary[]
function sortRecipes(all: RecipeSummary[], sort: Sort): RecipeSummary[]
function withinBudget(all: RecipeSummary[], budget: number): { fits: RecipeSummary[]; closest: { summary: RecipeSummary; short: number }[] }
function discountedProducts(recipes: Recipe[], catalog: Catalog, today: string): { product: Product; offer: Offer; percent: number; recipes: Recipe[] }[]
function fromHome(recipes: Recipe[], owned: ReadonlySet<string>, catalog: Catalog, today: string): RecipeSummary[]
```

- [ ] **Step 1:** Write failing tests for the functions: incomplete recipes sort after complete ones in every order; a price limit hides incomplete recipes; a budget equal to the total fits; incomplete recipes never appear in budget results; when nothing fits, exactly three closest are returned with the missing amount; when something fits, `closest` is empty; discounts are sorted by percent and hide products no recipe uses, expired offers and unapproved matches; owning everything gives a cost of 0; `fromHome` sorts by what is still to be paid.
- [ ] **Step 2:** Write failing browser tests: filters live in the address, survive a reload and the back button; unknown filter values are ignored; no results shows a message and a "clear filters" button; the budget page recalculates for the chosen number of servings, accepts `15,5` and shows a hint for ``, `0`, `-3` and `abc`; ingredient search works in both languages; each of the four pages leads to a recipe with both totals.
- [ ] **Step 3:** Run the tests. Expected: FAIL.
- [ ] **Step 4:** Implement the functions, then the pages.
- [ ] **Step 5:** Run all checks. Expected: PASS. Commit `feat: add recipes, budget, discounts and food at home`.

### Task 9: Shopping list

**Files:**
- Create: `src/domain/list.ts`, `src/components/useShoppingList.ts`, `src/components/ShoppingList.tsx`, `src/app/[lang]/list/page.tsx`
- Modify: `src/components/RecipeCalculator.tsx` (add button), `src/components/Header.tsx` (link with count)
- Test: `src/domain/list.test.ts`, `tests/e2e/list.spec.ts`

**Interfaces**
- Consumes: `needsFor`, `costOf`.
- Produces:

```ts
interface SavedList { version: 1; recipes: { recipeId: string; servings: number; owned: string[] }[]; ticked: string[]; removed: string[] } // ingredient ids
function readList(json: string | null, recipeIds: ReadonlySet<string>): SavedList
function combineNeeds(list: SavedList, recipes: Recipe[], catalog: Catalog): Need[]
function groupByStore(cost: Cost): { storeId: Store["id"]; lines: CostLine[]; pay: number }[]
```

- [ ] **Step 1:** Write failing tests: two recipes with 300 g and 200 g of chicken need one 500 g pack; 20 ml oil as a basic plus 200 ml to buy gives one need of 220 ml to buy; two basics stay a basic; an ingredient owned in one recipe is still bought for the other; subtotals add up to the total; damaged JSON, a wrong version or `null` gives an empty list; an unknown recipe is dropped and the valid one is kept.
- [ ] **Step 2:** Write failing browser tests: adding the same recipe again updates its servings instead of duplicating it; the list survives a reload; ticking keeps the total and removing lowers it; the number of stores is shown; ingredients without a price are listed separately and the total says "from"; the note about combined packs is visible with two recipes; an empty list links to the recipes; if storage is blocked, the page works until it is closed.
- [ ] **Step 3:** Run the tests. Expected: FAIL.
- [ ] **Step 4:** Implement. Storage key: `shopping-list`.
- [ ] **Step 5:** Run all checks. Expected: PASS. Commit `feat: add shopping list`.

### Task 10: Final checks and owner review

**Files:**
- Create: `tests/e2e/quality.spec.ts`, `docs/photo-review.md`, `README.md`
- Modify: anything the checks prove wrong

- [ ] **Step 1:** Write tests for every page in both languages at 375, 768 and 1440 px: no sideways scrolling, no console errors, no serious problems from `@axe-core/playwright`, `noindex`, and the demo banner wherever a `₾` is shown.
- [ ] **Step 2:** Run them, fix what fails, and run again. Expected: PASS.
- [ ] **Step 3:** Measure the production build of the home page with 4× CPU slowdown at 375 px. Expected: at least 45 frames per second while scrolling, and the headline visible within 2.5 seconds on simulated 4G. If it misses, lower the pixel ratio and grain count first.
- [ ] **Step 4:** Ask the owner to open the site on a real phone.
- [ ] **Step 5:** Find free-licence photos that show the actual dish. List file, author, licence, link and size in `docs/photo-review.md`. **Download only after the owner approves the list.** Recipes without a good photo keep the illustration.
- [ ] **Step 6:** Apply the owner's corrections from `docs/recipe-review.md` and set `approved` only on recipes the owner approved.
- [ ] **Step 7:** Write the README: how to run, test, add a recipe and change a demo price. Commit `chore: finish phase 1`.

Phase 1 is finished when every point in spec section 13 is true. Real prices, hosting and public launch belong to the Phase 2 plan.
