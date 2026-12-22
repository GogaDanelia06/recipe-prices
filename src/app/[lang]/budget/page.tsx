import type { Metadata } from "next";
import { BudgetForm } from "@/components/BudgetForm";
import { PageIntro } from "@/components/PageIntro";
import { RecipeGrid } from "@/components/RecipeGrid";
import { Results } from "@/components/Results";
import { getCatalog, getRecipes } from "@/data";
import { summarize, withinBudget } from "@/domain/discover";
import { formatLari, parseLari } from "@/domain/money";
import { tbilisiDate } from "@/domain/offers";
import { readServings } from "@/domain/servings";
import { t } from "@/i18n/dictionary";
import { formatCount, shortText } from "@/i18n/format";
import { langFrom } from "@/i18n/lang";

type Props = PageProps<"/[lang]/budget">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: t(await langFrom(params)).budget };
}

export default async function BudgetPage({ params, searchParams }: Props) {
  const lang = await langFrom(params);
  const words = t(lang);
  const query = await searchParams;
  const asked = typeof query.amount === "string";
  const amount = typeof query.amount === "string" ? query.amount : "";
  const servings = readServings(query.servings);
  const budget = parseLari(amount);
  const [recipes, catalog] = await Promise.all([getRecipes(), getCatalog()]);
  const result = budget === null ? null : withinBudget(summarize(recipes, catalog, tbilisiDate(new Date()), servings), budget);
  const link = { query: `servings=${servings}` };

  return (
    <>
      <PageIntro title={words.budgetTitle} text={`${words.budgetText} ${words.basicsOut}`} lang={lang}>
        <BudgetForm lang={lang} amount={amount} servings={servings} invalid={asked && budget === null} />
      </PageIntro>
      {result && (result.fits.length > 0 ? (
        <Results title={formatCount(result.fits.length, lang)}>
          <RecipeGrid cards={result.fits.map((summary) => ({ summary, ...link }))} lang={lang} />
        </Results>
      ) : (
        <Results title={words.nothingFits} text={words.closestText}>
          <RecipeGrid cards={result.closest.map(({ summary, short }) => ({ summary, ...link, note: shortText(formatLari(short), lang) }))} lang={lang} />
        </Results>
      ))}
    </>
  );
}
