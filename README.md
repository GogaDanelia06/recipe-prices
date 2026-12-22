# Sadili (სადილი)

Recipes in Georgian and English that show what a dish costs at today's store prices, how healthy it is, and what to buy where.

Prices come from the public online lists of 2 Nabiji, Agrohub and Europroduct. Every page is hidden from search engines until the owner approves the recipes.

## Run it

You need Node 24 or newer and [pnpm](https://pnpm.io/installation). Use only pnpm here, not npm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3100.

## Check it

| Command | What it does |
|---|---|
| `pnpm test` | Calculations and data |
| `pnpm e2e` | Builds the site and tests every page in a browser. The first time, run `pnpm exec playwright install chromium` |
| `pnpm typecheck` | Types |
| `pnpm lint` | Code style |

Run `pnpm e2e` with nothing else heavy running: the test browser draws the 3D bowl on the processor.

## Update the prices

```bash
pnpm prices
```

It takes about 5 minutes: one request every 1.5 seconds per store. A scheduled task in the Claude app, `sadili-daily-prices`, runs it every morning while the app is open. A price older than 7 days is no longer used, so without updates recipes lose their prices.

- `scripts/prices/collect.mjs` saves each store's list to `data/collected/` (not in git). A store that fails keeps its last list.
- `scripts/prices/publish.mjs` puts the linked products on the site, in `src/data/real/prices.json`. Lines starting with `CHECK` need a person: the product was renamed or its price moved by more than 70%, so its last price was kept.
- `src/data/real/links.json` says which store product is which ingredient. `size` is the pack in the ingredient's unit, or for `"soldBy": "weight"` the amount the price is for. For canned food it is an estimate of the drained weight. `share` is one piece as a part of the priced amount (a lemon is counted as 120 g).

See `docs/price-sources.md` for which stores are used and why.

To see the site with invented prices, as the page tests do, run `DEMO_PRICES=1 pnpm dev`.

## Add a recipe

1. Add it to the file for its meal in `src/data/recipes/`. Amounts are for the recipe's own number of servings, in the ingredient's unit (grams, millilitres or pieces).
2. If it needs a new ingredient, add that to `src/data/ingredients.ts` with nutrition per 100 g and the source. Link it to store products in `src/data/real/links.json` and give it a demo price in `src/data/products.ts`. Without a price, a dish's cost shows as "from".
3. Run `pnpm test`. It checks names, amounts, languages and nutrition, and says what is missing.

New recipes are drafts. After the owner approves one in `docs/recipe-review.md`, add `approved: true` to it. `SHOW_DRAFTS` in `src/data/index.ts` must be `false` before the site goes public.

## Add a photo

Save it as `public/photos/<recipe id>.webp`, about 1200 pixels wide, and add its photographer, licence and links to `src/data/photos.ts`. The recipe page shows the credit. Free licences require it, so do not remove it.

## Change a demo price

Edit `DEMO_PRICES` in `src/data/products.ts`. Prices are in tetri: `399` is 3.99₾. `sale(560)` adds the old price, and `kilo(...)` is for food sold by weight. Only the page tests use these.

## Where things are

| Folder | Contents |
|---|---|
| `src/domain/` | Cost, health, filters and the shopping list, as plain functions |
| `src/data/` | Recipes, ingredients, stores and prices |
| `src/i18n/` | Every visible text, in both languages |
| `src/app/[lang]/` | Pages |
| `src/components/` | Shared parts. `hero/` is the 3D bowl |
| `docs/` | Design, build plan and review sheets |
| `trial/` | The first look test. Not used by the site |

The font files in `src/fonts/` hold only Latin and Georgian letters. If a test says a character is missing, add it to `src/fonts/charset.ts` and run `pnpm fonts`.
