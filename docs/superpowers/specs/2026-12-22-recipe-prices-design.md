# Recipe prices: design

Date: 2026-12-22
Status: approved by the owner on 2026-12-22, together with the look of the trial home screen (`trial/`)
Name: `recipe-prices` is temporary

Items marked **(my call)** were chosen by Claude, not by the owner. Change any of them.

## 1. Why

Sites such as dazoge.info show product prices and discounts in Georgian stores. They do not answer the next question: what can I cook with this, what will it cost, and is it healthy?

This website starts from the meal. It shows recipes, what each costs at current store prices, which products to buy and where, and how healthy the meal is.

## 2. Goals

- Anyone can find a meal by type, budget, discount, or the food they have at home.
- Every recipe shows an honest cost, including what is really paid at the store.
- Every recipe has a health label that is explained, not just asserted.
- The visitor leaves with a shopping list: product, store, pack, price, total.

### Not in the first version

- Accounts, recipes submitted by users, comments
- Ordering, delivery, payments
- A mobile app (the website must work well on phones)
- Weekly meal planning
- Medical or personal diet advice

### This would be a failure

- A visitor trusts a price that is demo, expired, or for the wrong product.
- The cost looks low because something was quietly left out.
- Prices are collected from a store whose rules do not allow it.

## 3. Decided by the owner

| Topic | Decision |
|---|---|
| Audience | Everyone |
| Ways to start | All four: browse, budget, discounts, food at home |
| Store choice | Cheapest price for each product, in any store |
| Prices | Demo first, then collected from stores |
| Languages | Georgian and English |
| Recipes | Claude drafts about 30; the owner checks them before they go live |
| Health | Score based on nutrition |
| Cost | Show the amount used and the full pack price |

## 4. Build phases

1. **Website with demo prices.** All pages, 30 recipes, all calculations. For testing only, not promoted publicly.
2. **First real stores.** Two or three stores whose rules allow collection. Public launch happens here.
3. **Growth.** More stores and more recipes.

The first build plan covers phase 1 only. Phase 2 needs its own plan, because each store must be researched first.

## 5. Pages

Georgian is the default. Every page has an English version with its own address (`/ka/...`, `/en/...`).

### Home
Four clear ways to start, then a selection of today's cheapest recipes.

### Recipes
- Cards with photo, name, health label, cooking time, and the price to buy everything.
- Filters: health label, meal type (breakfast, soup, main, salad, snack, dessert), maximum price, maximum time.
- Sorting: cheapest, healthiest, quickest. Default is cheapest.
- Cards and sorting use the **pay at the store** total for 2 servings, so recipes are compared fairly **(my call)**.

### Budget
The visitor enters an amount in ₾ and the number of servings. The page lists recipes whose **pay at the store** total fits, cheapest first. If nothing fits, it shows the three closest recipes and how much more each needs.

### Discounts
Discounted products that at least one recipe uses, biggest discount first. Each links to its recipes.

### Food at home
The visitor picks ingredients from a searchable list. Recipes are sorted by the lowest **pay at the store** cost of what is still missing, for 2 servings. Chosen ingredients count as fully available; quantities are not asked for **(my call)**.

### Recipe
- Photo, description, time, steps, health label and nutrition per serving
- Servings control that recalculates quantities, products and prices
- For each ingredient: amount, chosen product, store, pack size, price, old price if discounted
- Two totals: **cost of what you use** and **pay at the store**
- "I have this" on each ingredient, which removes it from the totals
- "Add to shopping list"

### Shopping list
- Combines several recipes and groups products by store, with a subtotal for each store and one total.
- The number of stores is shown clearly, since the cheapest choice may need several visits.
- Items can be ticked off or removed. The list is saved in the browser, so no account is needed.

## 6. How the cost is calculated

Each ingredient has a base unit: grams, millilitres or pieces. Where needed, it also stores a conversion, such as the weight of one egg or the density of oil.

For each ingredient:

1. Take the needed amount for the chosen number of servings.
2. Find all valid offers from products matched to that ingredient.
3. For each offer: packs = needed amount / pack size, rounded up. Products sold by weight are not rounded.
4. Choose the offer with the lowest amount paid. If equal, choose the lower price per unit.

Then:

- **Pay at the store** = packs × pack price
- **Cost of what you use** = needed amount × price per unit

The shopping list first adds together equal ingredients from all recipes and only then chooses packs. Its total can therefore be lower than the sum of the separate recipes. The page explains this.

**Basics.** Salt, pepper, water, sugar and cooking oil in small amounts are listed as "you probably have this" and are left out of the totals, with a visible note and a switch to include them **(my call)**. "Small" means up to 30 g or 30 ml per recipe. Larger amounts are counted normally.

**Missing price.** If an ingredient has no valid offer, the recipe says "no price for: X" and shows the total as "from X₾". It is excluded from budget results and sorted after complete recipes.

**Example** (demo numbers). A recipe needs 300 g of chicken. A 500 g pack costs 4.00₾. Used: 2.40₾. Paid: 4.00₾.

## 7. Health label

Based on the UK traffic-light limits per 100 g of food, plus calories and protein **(my call)**. The recipe is measured as the raw ingredients combined, without added water, so a soup does not look healthier only because it is diluted. For deep frying, only the oil the food absorbs is counted. Basics are always included in nutrition, even when left out of the price.

| Per 100 g | 0 points | 1 point | 2 points |
|---|---|---|---|
| Fat | 3 g or less | between | over 17.5 g |
| Saturated fat | 1.5 g or less | between | over 5 g |
| Sugar | 5 g or less | between | over 22.5 g |
| Salt | 0.3 g or less | between | over 1.5 g |

For a serving over 100 g, a nutrient also gets 2 points if one serving has over 21 g fat, 6 g saturated fat, 27 g sugar or 1.8 g salt.

- Add 1 point if a serving has over 800 kcal.
- Subtract 1 point if protein gives at least 20% of the calories.
- Subtract 1 point if vegetables, fruit, beans or fresh herbs are at least half of the weight. Potatoes and juice do not count.
- Add 2 points if the dish is deep fried.
- A dish with 2 points for sugar is never called healthy.

The last three rules were added after checking the 30 recipes: without them Greek salad was junk, home fries were normal and pelamushi was healthy.

| Points | Label |
|---|---|
| 2 or less | Healthy |
| 3 to 5 | Normal |
| 6 or more | Junk |

The recipe page shows which numbers led to the label and says they are estimates, not medical advice. The point limits must be tested on the 30 recipes and adjusted by rule, never by overriding one recipe by hand.

Nutrition per ingredient comes from USDA FoodData Central. Georgian products missing there use the package label, with the source recorded.

## 8. Data

| Item | Main fields |
|---|---|
| Ingredient | names (ka, en), base unit, conversions, nutrition per 100 g, source, is basic |
| Recipe | names, description, steps (ka, en), photo and credit, time, servings, meal type, status (draft, approved) |
| Recipe ingredient | recipe, ingredient, amount, optional or not |
| Store | name, logo, website, demo or real, collection permission |
| Product | name, brand, barcode if known, pack size and unit, sold by weight or pack |
| Offer | product, store, price, old price, date seen, end date, link |
| Match | product, ingredient, status (suggested, approved, rejected) |

Only approved recipes and approved matches appear on the public website. In the phase 1 test version, draft recipes also appear with a "Draft" mark so the owner can review them in place. Optional ingredients are listed but are not in the totals.

In phase 1 this data lives in typed files checked by a validator. Pages read it through one data layer, so phase 2 can move it to a PostgreSQL database without rewriting pages.

## 9. Prices

### Demo prices (phase 1)
- Invented stores, "Demo store A", "B" and "C", so false prices are never attached to a real company **(my call)**.
- A visible "Demo prices" banner on every page with a price.
- Hidden from search engines.
- The data includes awkward cases: missing prices, expired offers, products by weight, equal prices.

### Real prices (phase 2)
- Before collecting from a store, check its terms, its robots rules and whether it offers a feed. Record the result. If it does not allow collection, ask the store or skip it. Never bypass a block or login.
- One separate collector per store, once a day, at a low request rate. If one fails, the others continue.
- A price is shown with the date it was seen. It is not used after its end date or after 7 days without an update.
- A price that changes by more than 70% in a day waits for a manual check.
- New products get a suggested match, and a person approves it. A wrong match is worse than a missing one.
- Prices can differ between branches. The website says prices are for the chain and may vary.

dazoge.info data is not used without its owner's permission.

## 10. Recipes and photos

- About 30 recipes, with a mix of Georgian and international dishes and all three health labels. Each meal type has at least three **(my call)**.
- Claude writes them in original words in both languages. The owner checks taste, amounts, steps and the Georgian text.
- Photos are free-licence images that show the actual dish, with credit stored. If none fits, the card uses a simple illustration until the owner has a photo **(my call)**.

## 11. Look and quality

- Designed for phones first. Price and health label are the two things to notice on every card.
- The owner reviews the home and recipe pages before the rest are styled.
- Health labels use text as well as color. Pages work with a keyboard and a screen reader.
- Prices are shown as `12.40₾`.

### Visual style (owner's reference: the "Savora" recipe homepage)

The owner wants something like this reference, with 3D animation. Take its feeling, not its name, logo, text or images.

- Warm off-white background, large white panel with rounded corners, near-black flowing shape behind the food
- One large bowl seen from above as the main object, with fresh ingredients floating around it
- Very large bold headline, short text, one dark rounded main button, floating rounded navigation
- Color comes mostly from the food; one small red-orange accent
- Small floating labels attached to ingredients

Changes for this website **(my call)**:

- The floating labels show useful facts: ingredient, price, discount, calories.
- The numbers under the headline are real, taken from the site's data. No invented statistics.
- The four ways to start are visible on the first screen or directly below it.
- The font must support Georgian properly. FiraGO has real Georgian letters, a Georgian italic and the ₾ sign, and is the approved font.

### 3D animation (details are my call)

- **Opening:** ingredients drift in at different depths and settle around the bowl.
- **Pointer:** the scene tilts slightly, so near and far ingredients move differently.
- **Scroll:** the ingredients drop into the bowl one by one, their prices add up, and the final meal price appears. This explains the whole website without text.
- **Other pages:** only small effects, such as a light tilt on cards. Filters, prices and the shopping list stay fast and calm.
- Built with Three.js through React Three Fiber. The food is real 3D modelled in code, as in the approved trial, so it needs no bought or licensed images.
- The headline, price and buttons are normal page content, usable before the 3D loads.
- Phones get fewer objects. Visitors who prefer reduced motion, or whose device cannot run 3D, get a still image with the same information.

## 12. Technology (my call)

- Next.js with TypeScript, in its own project, separate from `monolith-front`
- Cost, matching and health calculations in plain functions, separate from the pages
- PostgreSQL and scheduled collectors in phase 2
- Hosting is chosen before the public launch

## 13. Phase 1 is done when

- All four ways to start lead to a recipe with both totals.
- Changing servings updates amounts, packs and both totals correctly.
- A list made from two recipes combines shared ingredients and groups products by store.
- Automatic tests cover pack rounding, products by weight, equal prices, expired and missing offers, basics, and the health limits.
- All 30 recipes exist in both languages and the owner has approved them.
- Every page works on a phone, and every page with prices shows the demo banner.
- The home animation runs smoothly on a mid-range phone, and the still version works with reduced motion.
