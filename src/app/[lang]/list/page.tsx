import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ShoppingList } from "@/components/ShoppingList";
import { catalogFor, getCatalog, getRecipes } from "@/data";
import { tbilisiDate } from "@/domain/offers";
import { t } from "@/i18n/dictionary";
import { langFrom } from "@/i18n/lang";

type Props = PageProps<"/[lang]/list">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: t(await langFrom(params)).listTitle };
}

export default async function ListPage({ params }: Props) {
  const lang = await langFrom(params);
  const words = t(lang);
  const [all, catalog] = await Promise.all([getRecipes(), getCatalog()]);
  // The list lives in the browser, so every recipe is sent, without its long cooking steps.
  const recipes = all.map((recipe) => ({ ...recipe, steps: [] }));
  const used = all.flatMap((recipe) => recipe.ingredients.map((i) => i.ingredientId));

  return (
    <>
      <PageIntro title={words.listTitle} text={words.listText} lang={lang} />
      <ShoppingList recipes={recipes} catalog={catalogFor(catalog, used)} today={tbilisiDate(new Date())} lang={lang} />
    </>
  );
}
