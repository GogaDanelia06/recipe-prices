import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Results } from "@/components/Results";
import { getCatalog, getRecipes } from "@/data";
import { discountedProducts } from "@/domain/discover";
import { formatLari } from "@/domain/money";
import { tbilisiDate } from "@/domain/offers";
import { DEFAULT_SERVINGS } from "@/domain/servings";
import { t } from "@/i18n/dictionary";
import { formatDay, formatServings } from "@/i18n/format";
import { langFrom } from "@/i18n/lang";
import styles from "./page.module.css";

type Props = PageProps<"/[lang]/discounts">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: t(await langFrom(params)).discounts };
}

export default async function DiscountsPage({ params }: Props) {
  const lang = await langFrom(params);
  const words = t(lang);
  const [recipes, catalog] = await Promise.all([getRecipes(), getCatalog()]);
  const discounts = discountedProducts(recipes, catalog, tbilisiDate(new Date()));
  const stores = new Map(catalog.stores.map((s) => [s.id, s.name[lang]]));

  return (
    <>
      <PageIntro title={words.discountsTitle} text={words.discountsText} lang={lang} />
      {discounts.length === 0 && <Results title={words.noDiscounts} />}
      <ul className={styles.list}>
        {discounts.map(({ product, offer, percent, recipes: using }) => (
          <li key={product.id} data-testid="discount">
            <strong className={styles.percent}>−{percent}%</strong>
            <div className={styles.product}>
              <h2>{product.name[lang]}</h2>
              {product.shopName && <small lang="ka">{product.shopName}</small>}
              <p><b>{formatLari(offer.price)}</b> {offer.oldPrice && <s>{formatLari(offer.oldPrice)}</s>}</p>
              <small>{stores.get(offer.storeId)}{offer.endsOn && `, ${words.until.toLowerCase()} ${formatDay(offer.endsOn)}`}</small>
            </div>
            <div className={styles.recipes}>
              <h3>{words.cookWith}</h3>
              <ul>{using.map(({ recipe, servings }) => (
                <li key={recipe.id}>
                  <Link href={`/${lang}/recipes/${recipe.id}?servings=${servings}`}>
                    {recipe.name[lang]}{servings !== DEFAULT_SERVINGS && `, ${formatServings(servings, lang)}`}
                  </Link>
                </li>
              ))}</ul>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
