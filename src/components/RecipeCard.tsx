import Link from "next/link";
import { isComplete, type RecipeSummary } from "@/domain/discover";
import { formatLari } from "@/domain/money";
import type { Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import { HealthBadge } from "./HealthBadge";
import styles from "./RecipeCard.module.css";
import { RecipeImage } from "./RecipeImage";

export interface CardProps {
  summary: RecipeSummary;
  lang: Lang;
  /** Carries servings or food at home into the recipe, so it opens with the same price. */
  query?: string;
  note?: string;
}

export function RecipeCard({ summary, lang, query, note }: CardProps) {
  const words = t(lang);
  const { recipe, health, cost } = summary;
  return (
    <article className={styles.card}>
      <div className={styles.picture}><RecipeImage recipe={recipe} lang={lang} /></div>
      <div className={styles.body}>
        <h3><Link href={`/${lang}/recipes/${recipe.id}${query ? `?${query}` : ""}`}>{recipe.name[lang]}</Link></h3>
        <div className={styles.marks}>
          <HealthBadge label={health.label} lang={lang} />
          <span>{recipe.minutes} {words.minutes}</span>
          {recipe.status === "draft" && <span>{words.draft}</span>}
        </div>
        <strong data-testid="card-price">{!isComplete(summary) && `${words.from} `}{formatLari(cost.pay)}</strong>
        {note && <span className={styles.note}>{note}</span>}
      </div>
    </article>
  );
}
