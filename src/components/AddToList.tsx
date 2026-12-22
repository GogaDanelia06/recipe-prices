"use client";

import Link from "next/link";
import { addRecipe, type SavedRecipe } from "@/domain/list";
import type { Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import styles from "./AddToList.module.css";
import { useShoppingList } from "./useShoppingList";

interface Props {
  lang: Lang;
  entry: SavedRecipe;
  ingredientIds: string[];
}

const isSame = (a: SavedRecipe, b: SavedRecipe) =>
  a.servings === b.servings && a.owned.length === b.owned.length && a.owned.every((id) => b.owned.includes(id));

export function AddToList({ lang, entry, ingredientIds }: Props) {
  const words = t(lang);
  const { list, update } = useShoppingList();
  const saved = list.recipes.find((r) => r.recipeId === entry.recipeId);
  const done = saved !== undefined && isSame(saved, entry);

  return (
    <div className={styles.row}>
      <button className={styles.add} data-done={done} onClick={() => !done && update((l) => addRecipe(l, entry, ingredientIds))}>
        <span aria-live="polite">{done ? words.inList : saved ? words.updateList : words.addToList}</span>
      </button>
      {saved && <Link href={`/${lang}/list`}>{words.openList}</Link>}
    </div>
  );
}
