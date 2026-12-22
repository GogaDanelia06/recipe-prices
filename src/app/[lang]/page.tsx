import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero, type HeroProduct } from "@/components/hero/Hero";
import { RecipeCard } from "@/components/RecipeCard";
import { getCatalog, getRecipe, getRecipes } from "@/data";
import { CARD_SERVINGS, isComplete, sortRecipes, summarize } from "@/domain/discover";
import { tbilisiDate } from "@/domain/offers";
import { t } from "@/i18n/dictionary";
import { langFrom } from "@/i18n/lang";
import styles from "./page.module.css";

const HERO_RECIPE = "chicken-rice-bowl";
const CHEAPEST_SHOWN = 6;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = await langFrom(params);
  const words = t(lang);
  const today = tbilisiDate(new Date());
  const [catalog, recipes, heroRecipe] = await Promise.all([getCatalog(), getRecipes(), getRecipe(HERO_RECIPE)]);
  if (!heroRecipe) notFound();

  const [hero] = summarize([heroRecipe], catalog, today, CARD_SERVINGS);
  const cheapest = sortRecipes(summarize(recipes, catalog, today).filter(isComplete), "cheapest").slice(0, CHEAPEST_SHOWN);
  const storeName = (id: string) => catalog.stores.find((s) => s.id === id)?.name[lang] ?? "";
  const products: HeroProduct[] = (hero?.cost.lines ?? []).flatMap(({ need, choice }) => {
    if (need.kind !== "buy" || !choice) return [];
    const { product, offer, packs, pay } = choice;
    return [{
      id: need.ingredientId,
      name: catalog.ingredients.find((i) => i.id === need.ingredientId)?.name[lang] ?? "",
      pack: packs === null ? product.name[lang].replace(/,.*$/, `, ${need.amount} ${lang === "ka" ? "გ" : "g"}`) : product.name[lang] + (packs > 1 ? ` × ${packs}` : ""),
      store: storeName(offer.storeId),
      pay,
      ...(offer.oldPrice && { oldPay: Math.round((pay / offer.price) * offer.oldPrice) }),
    }];
  });
  const starts = [
    { href: `/${lang}/recipes`, title: words.startRecipes, text: words.startRecipesText },
    { href: `/${lang}/budget`, title: words.startBudget, text: words.startBudgetText },
    { href: `/${lang}/discounts`, title: words.startDiscounts, text: words.startDiscountsText },
    { href: `/${lang}/at-home`, title: words.startHome, text: words.startHomeText },
  ];

  return (
    <>
      <Hero lang={lang} recipeId={heroRecipe.id} recipeName={heroRecipe.name[lang]} products={products}
        used={hero?.cost.used ?? 0} kcal={Math.round(hero?.health.perServing.kcal ?? 0)} />
      <section className={styles.starts} aria-labelledby="starts">
        <h2 id="starts">{words.whereStart}</h2>
        <ul>
          {starts.map(({ href, title, text }) => (
            <li key={href}><Link href={href}><b>{title}</b><span>{text}</span></Link></li>
          ))}
        </ul>
      </section>
      <section className={styles.cheapest} aria-labelledby="cheapest">
        <h2 id="cheapest">{words.cheapestToday}</h2>
        <p>{words.cheapestNote}</p>
        <div className={styles.grid}>{cheapest.map((s) => <RecipeCard key={s.recipe.id} summary={s} lang={lang} />)}</div>
      </section>
    </>
  );
}
