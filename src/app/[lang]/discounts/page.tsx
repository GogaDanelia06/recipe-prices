import type { Metadata } from "next";
import Link from "next/link";
import { FoodPicture } from "@/components/illustration/FoodPicture";
import { PageIntro } from "@/components/PageIntro";
import { RecipeImage } from "@/components/RecipeImage";
import { Results } from "@/components/Results";
import { getCatalog, getRecipes } from "@/data";
import { discountedProducts, type Discount } from "@/domain/discover";
import { formatLari } from "@/domain/money";
import { tbilisiDate } from "@/domain/offers";
import { DEFAULT_SERVINGS } from "@/domain/servings";
import { t } from "@/i18n/dictionary";
import { formatDay, formatServings } from "@/i18n/format";
import type { Lang } from "@/domain/types";
import { langFrom } from "@/i18n/lang";
import styles from "./page.module.css";

type Props = PageProps<"/[lang]/discounts">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: t(await langFrom(params)).discounts };
}

const DISHES_SHOWN = 4;

/** Dishes with a real photo come first; the rest open on request. */
function Dishes({ using, lang }: { using: Discount["recipes"]; lang: Lang }) {
  const words = t(lang);
  const sorted = [...using].sort((a, b) => Number(!a.recipe.photo) - Number(!b.recipe.photo));
  const rest = sorted.slice(DISHES_SHOWN);
  const list = (dishes: Discount["recipes"]) => (
    <ul>{dishes.map(({ recipe, servings }) => (
      <li key={recipe.id}>
        <Link href={`/${lang}/recipes/${recipe.id}?servings=${servings}`}>
          <span className={styles.thumb} aria-hidden><RecipeImage recipe={recipe} lang={lang} sizes="60px" /></span>
          <span>{recipe.name[lang]}{servings !== DEFAULT_SERVINGS && `, ${formatServings(servings, lang)}`}</span>
        </Link>
      </li>
    ))}</ul>
  );
  return (
    <div className={styles.recipes}>
      <h3>{words.cookWith}</h3>
      {list(sorted.slice(0, DISHES_SHOWN))}
      {rest.length > 0 && <details><summary>{words.moreDishes} {rest.length}</summary>{list(rest)}</details>}
    </div>
  );
}

export default async function DiscountsPage({ params }: Props) {
  const lang = await langFrom(params);
  const words = t(lang);
  const [recipes, catalog] = await Promise.all([getRecipes(), getCatalog()]);
  const discounts = discountedProducts(recipes, catalog, tbilisiDate(new Date()));
  const foodOf = new Map(catalog.matches.map((m) => [m.productId, m.ingredientId]));
  const stores = new Map(catalog.stores.map((s) => [s.id, s.name[lang]]));

  return (
    <>
      <PageIntro title={words.discountsTitle} text={words.discountsText} lang={lang} />
      {discounts.length === 0 && <Results title={words.noDiscounts} />}
      <ul className={styles.list}>
        {discounts.map(({ product, offer, percent, recipes: using }) => (
          <li key={product.id} data-testid="discount">
            <div className={styles.picture}><FoodPicture ingredientId={foodOf.get(product.id) ?? ""} /></div>
            <div className={styles.product}>
              <strong className={styles.percent}>−{percent}%</strong>
              <h2>{product.name[lang]}</h2>
              {product.shopName && <small lang="ka">{product.shopName}</small>}
              <p><b>{formatLari(offer.price)}</b> {offer.oldPrice && <s>{formatLari(offer.oldPrice)}</s>}</p>
              <small>{stores.get(offer.storeId)}{offer.endsOn && `, ${words.until.toLowerCase()} ${formatDay(offer.endsOn)}`}</small>
            </div>
            <Dishes using={using} lang={lang} />
          </li>
        ))}
      </ul>
    </>
  );
}
