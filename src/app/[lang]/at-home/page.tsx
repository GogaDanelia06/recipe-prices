import type { Metadata } from "next";
import { IngredientPicker } from "@/components/IngredientPicker";
import { PageIntro } from "@/components/PageIntro";
import { RecipeGrid } from "@/components/RecipeGrid";
import { Results } from "@/components/Results";
import { getCatalog, getRecipes } from "@/data";
import { boughtIds, fromHome } from "@/domain/discover";
import { tbilisiDate } from "@/domain/offers";
import { readIds } from "@/domain/query";
import { t } from "@/i18n/dictionary";
import { formatCount } from "@/i18n/format";
import { langFrom } from "@/i18n/lang";

type Props = PageProps<"/[lang]/at-home">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: t(await langFrom(params)).atHome };
}

export default async function AtHomePage({ params, searchParams }: Props) {
  const lang = await langFrom(params);
  const words = t(lang);
  const [recipes, catalog, query] = await Promise.all([getRecipes(), getCatalog(), searchParams]);
  const bought = new Set(recipes.flatMap((recipe) => boughtIds(recipe, catalog)));
  const foods = catalog.ingredients
    .filter(({ id }) => bought.has(id))
    .map(({ id, name }) => ({ id, name }))
    .sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
  const owned = readIds(query.have, foods.map((f) => f.id));
  const found = fromHome(recipes, new Set(owned), catalog, tbilisiDate(new Date()));

  return (
    <>
      <PageIntro title={words.atHomeTitle} text={`${words.atHomeText} ${words.basicsOut}`} lang={lang}><IngredientPicker foods={foods} lang={lang} /></PageIntro>
      {owned.length === 0 ? <Results title={words.pickFirst} /> : (
        <Results title={formatCount(found.length, lang)}>
          <RecipeGrid cards={found.map((summary) => ({ summary, query: `have=${owned.join(",")}`, note: words.stillToPay }))} lang={lang} />
        </Results>
      )}
    </>
  );
}
