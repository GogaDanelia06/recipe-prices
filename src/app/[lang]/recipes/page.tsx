import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { RecipeFilters } from "@/components/RecipeFilters";
import { RecipeGrid } from "@/components/RecipeGrid";
import { Results } from "@/components/Results";
import { getCatalog, getRecipes } from "@/data";
import { filterRecipes, sortRecipes, summarize } from "@/domain/discover";
import { tbilisiDate } from "@/domain/offers";
import { readFilters } from "@/domain/query";
import { t } from "@/i18n/dictionary";
import { formatCount } from "@/i18n/format";
import { langFrom } from "@/i18n/lang";

type Props = PageProps<"/[lang]/recipes">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: t(await langFrom(params)).recipes };
}

export default async function RecipesPage({ params, searchParams }: Props) {
  const lang = await langFrom(params);
  const words = t(lang);
  const { filters, sort } = readFilters(await searchParams);
  const [recipes, catalog] = await Promise.all([getRecipes(), getCatalog()]);
  const found = sortRecipes(filterRecipes(summarize(recipes, catalog, tbilisiDate(new Date())), filters), sort);

  return (
    <>
      <PageIntro title={words.recipes} text={`${words.recipesText} ${words.basicsOut}`} lang={lang}><RecipeFilters lang={lang} /></PageIntro>
      {found.length > 0 ? (
        <Results title={formatCount(found.length, lang)}><RecipeGrid cards={found.map((summary) => ({ summary }))} lang={lang} /></Results>
      ) : (
        <Results title={words.noMatch} text={words.noMatchHelp}><Link href={`/${lang}/recipes`} scroll={false}>{words.clearFilters}</Link></Results>
      )}
    </>
  );
}
