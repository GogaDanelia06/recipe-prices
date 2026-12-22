import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoBanner } from "@/components/DemoBanner";
import { HealthBadge } from "@/components/HealthBadge";
import { RecipeCalculator } from "@/components/RecipeCalculator";
import { RecipeImage } from "@/components/RecipeImage";
import { catalogFor, getCatalog, getRecipe } from "@/data";
import { healthOf } from "@/domain/health";
import { tbilisiDate } from "@/domain/offers";
import { readServings } from "@/domain/servings";
import { readIds } from "@/domain/query";
import { t } from "@/i18n/dictionary";
import { methodFor, reasonText } from "@/i18n/format";
import { langFrom } from "@/i18n/lang";
import styles from "./page.module.css";

type Props = PageProps<"/[lang]/recipes/[id]">;

async function load(params: Props["params"]) {
  const lang = await langFrom(params);
  const recipe = await getRecipe((await params).id);
  if (!recipe) notFound();
  return { lang, recipe };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, recipe } = await load(params);
  return { title: recipe.name[lang], description: recipe.description[lang] };
}

export default async function RecipePage({ params, searchParams }: Props) {
  const { lang, recipe } = await load(params);
  const query = await searchParams;
  const words = t(lang);
  const catalog = catalogFor(await getCatalog(), recipe.ingredients.map((i) => i.ingredientId));
  const health = healthOf(recipe, catalog.ingredients);
  const { perServing } = health;
  const nutrition = [
    [words.kcal, `${Math.round(perServing.kcal)} ${words.kcalUnit}`],
    ...(["protein", "fat", "saturated", "sugar", "salt"] as const).map((id) => [words[id], `${perServing[id].toFixed(1)} ${lang === "ka" ? "გ" : "g"}`]),
  ];

  return (
      <article>
        <header className={styles.intro}>
          <div className={styles.copy}>
            <div className={styles.marks}>
              <HealthBadge label={health.label} lang={lang} />
              <span>{recipe.minutes} {words.minutes}</span>
              {recipe.status === "draft" && <span className={styles.draft}>{words.draft}</span>}
            </div>
            <h1>{recipe.name[lang]}</h1>
            <p>{recipe.description[lang]}</p>
            <DemoBanner lang={lang} />
          </div>
          <div className={styles.picture}><RecipeImage recipe={recipe} lang={lang} credit /></div>
        </header>

        <div className={styles.columns}>
          <RecipeCalculator recipe={recipe} catalog={catalog} today={tbilisiDate(new Date())} lang={lang}
            startServings={readServings(query.servings)} startOwned={readIds(query.have, recipe.ingredients.map((i) => i.ingredientId))} />
          <div className={styles.side}>
            <section className={styles.method}>
              <h2>{words.method}</h2>
              <p>{methodFor(recipe.servings, lang)}</p>
              <ol>{recipe.steps.map((step, i) => <li key={i}>{step[lang]}</li>)}</ol>
            </section>
            <section className={styles.health}>
              <div className={styles.healthTop}><h2>{words.healthTitle}</h2><HealthBadge label={health.label} lang={lang} /></div>
              {health.reasons.length > 0 && <ul className={styles.reasons}>{health.reasons.map((r) => <li key={r.id}>{reasonText(r, lang)}</li>)}</ul>}
              <h3>{words.perServing}</h3>
              <dl>{nutrition.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
              <p>{words.estimate}</p>
            </section>
          </div>
        </div>
      </article>
  );
}
