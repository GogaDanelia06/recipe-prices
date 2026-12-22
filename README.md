# Sadili (სადილი)

Recipes in Georgian and English that show what a dish costs at today's store prices, how healthy it is, and what to buy where.

**All prices and stores are invented for now.** Real prices are phase 2. Every page is hidden from search engines until then.

## Run it

You need Node 24 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3100.

## Check it

| Command | What it does |
|---|---|
| `npm test` | Calculations and data |
| `npm run e2e` | Builds the site and tests every page in a browser. The first time, run `npx playwright install chromium` |
| `npm run typecheck` | Types |
| `npm run lint` | Code style |

Run `npm run e2e` with nothing else heavy running: the test browser draws the 3D bowl on the processor.

## Add a recipe

1. Add it to the file for its meal in `src/data/recipes/`. Amounts are for the recipe's own number of servings, in the ingredient's unit (grams, millilitres or pieces).
2. If it needs a new ingredient, add that to `src/data/ingredients.ts` with nutrition per 100 g and the source. Give it a price in `src/data/products.ts`, or its cost shows as "from".
3. Run `npm test`. It checks names, amounts, languages and nutrition, and says what is missing.

New recipes are drafts. After the owner approves one in `docs/recipe-review.md`, add `approved: true` to it. `SHOW_DRAFTS` in `src/data/index.ts` must be `false` before the site goes public.

## Add a photo

Save it as `public/photos/<recipe id>.webp`, about 1200 pixels wide, and add its photographer, licence and links to `src/data/photos.ts`. The recipe page shows the credit. Free licences require it, so do not remove it.

## Change a demo price

Edit `DEMO_PRICES` in `src/data/products.ts`. Prices are in tetri: `399` is 3.99₾. `sale(560)` adds the old price, and `kilo(...)` is for food sold by weight. The home page dish is `chicken-rice-bowl`, so its prices change there too.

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

The font files in `src/fonts/` hold only Latin and Georgian letters. If a test says a character is missing, add it to `src/fonts/charset.ts` and run `npm run fonts`.
