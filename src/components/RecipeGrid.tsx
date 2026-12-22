import type { Lang } from "@/domain/types";
import { RecipeCard, type CardProps } from "./RecipeCard";
import styles from "./RecipeGrid.module.css";

export const RecipeGrid = ({ cards, lang }: { cards: Omit<CardProps, "lang">[]; lang: Lang }) => (
  <div className={styles.grid}>{cards.map((card) => <RecipeCard key={card.summary.recipe.id} {...card} lang={lang} />)}</div>
);
