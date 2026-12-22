"use client";

import Link from "next/link";
import { useRef } from "react";
import { costOf, type CostLine } from "@/domain/cost";
import { combineNeeds, groupByStore, removeRecipe, toggleId } from "@/domain/list";
import { formatLari } from "@/domain/money";
import type { Catalog, Lang, Recipe } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import { formatAmount, formatDay, formatServings, packText, shopNameOf, payAtStores } from "@/i18n/format";
import { OldPrice } from "./OldPrice";
import { Results } from "./Results";
import styles from "./ShoppingList.module.css";
import { useShoppingList } from "./useShoppingList";

interface Props {
  recipes: Recipe[];
  catalog: Catalog;
  today: string;
  lang: Lang;
}

export function ShoppingList({ recipes, catalog, today, lang }: Props) {
  const words = t(lang);
  const { list, ready, update } = useShoppingList();
  const summary = useRef<HTMLElement>(null);
  if (!ready) return <div className={styles.waiting} />;
  if (list.recipes.length === 0) {
    return <Results title={words.listEmpty} text={words.listEmptyText}><Link href={`/${lang}/recipes`}>{words.startRecipes}</Link></Results>;
  }

  const cost = costOf(combineNeeds(list, recipes, catalog), catalog, today);
  const groups = groupByStore(cost);
  const ingredients = new Map(catalog.ingredients.map((i) => [i.id, i]));
  const stores = new Map(catalog.stores.map((s) => [s.id, s.name[lang]]));
  const nameOf = (id: string) => ingredients.get(id)?.name[lang] ?? id;
  const amountOf = ({ need }: CostLine) => formatAmount(need.amount, ingredients.get(need.ingredientId)?.unit ?? "g", lang);
  const basics = cost.lines.filter((l) => l.need.kind === "basic");
  const noPrice = cost.lines.filter((l) => l.need.kind === "buy" && !l.choice);
  // The oldest date is shown, so no price looks fresher than it is.
  const seenOn = cost.lines.flatMap(({ choice }) => choice?.offer.seenOn ?? []).sort()[0];

  // The pressed button disappears, so the keyboard moves on to the new total.
  const remove = (change: Parameters<typeof update>[0]) => {
    update(change);
    summary.current?.focus();
  };

  const lineItem = (line: CostLine) => {
    const { need: { ingredientId }, choice } = line;
    const ticked = list.ticked.includes(ingredientId);
    return (
      <li key={ingredientId} data-ticked={ticked}>
        <label>
          <input type="checkbox" checked={ticked} onChange={() => update((l) => ({ ...l, ticked: toggleId(l.ticked, ingredientId) }))} />
          <span>
            <b>{nameOf(ingredientId)}</b>
            <small>{choice && `${packText(choice, lang)}, `}{words.need} {amountOf(line)}</small>
            {shopNameOf(choice) && <small lang="ka">{shopNameOf(choice)}</small>}
          </span>
        </label>
        {choice && <span className={styles.price}><OldPrice choice={choice} /><b>{formatLari(choice.pay)}</b></span>}
        <button className={styles.remove} aria-label={`${words.remove} ${nameOf(ingredientId)}`}
          onClick={() => remove((l) => ({ ...l, removed: toggleId(l.removed, ingredientId) }))}>×</button>
      </li>
    );
  };

  return (
    <div className={styles.columns}>
      <div className={styles.stores}>
        {groups.map(({ storeId, lines, pay }) => (
          <section key={storeId} className={styles.panel} data-testid="store">
            <header><h2>{stores.get(storeId)}</h2><b>{formatLari(pay)}</b></header>
            <ul>{lines.map(lineItem)}</ul>
          </section>
        ))}
        {noPrice.length > 0 && (
          <section className={styles.panel} data-testid="no-price">
            <header><h2>{words.noPriceTitle}</h2></header>
            <ul>{noPrice.map(lineItem)}</ul>
          </section>
        )}
        {basics.length > 0 && (
          <section className={styles.basics}>
            <h2>{words.basicsTitle}</h2>
            <p>{basics.map((line) => `${nameOf(line.need.ingredientId)} (${amountOf(line)})`).join(", ")}. {words.basicsNote}</p>
          </section>
        )}
      </div>

      <aside ref={summary} tabIndex={-1} className={styles.summary} aria-label={words.total}>
        <p data-testid="store-count">{payAtStores(groups.length, lang)}</p>
        <strong data-testid="list-total">{noPrice.length > 0 && <span>{words.from} </span>}{formatLari(cost.pay)}</strong>
        {list.recipes.length > 1 && <p>{words.combined}</p>}
        {list.removed.length > 0 && (
          <button className={styles.back} onClick={() => remove((l) => ({ ...l, removed: [] }))}>{words.bringBack} ({list.removed.length})</button>
        )}
        <h2>{words.dishes}</h2>
        <ul>
          {list.recipes.map(({ recipeId, servings, owned }) => {
            const name = recipes.find((r) => r.id === recipeId)?.name[lang] ?? recipeId;
            return (
              <li key={recipeId} data-testid="list-recipe">
                <span>
                  <Link href={`/${lang}/recipes/${recipeId}?servings=${servings}${owned.length > 0 ? `&have=${owned.join(",")}` : ""}`}>{name}</Link>
                  <small>{formatServings(servings, lang)}</small>
                </span>
                <button className={styles.remove} aria-label={`${words.remove} ${name}`} onClick={() => remove((l) => removeRecipe(l, recipeId))}>×</button>
              </li>
            );
          })}
        </ul>
        {seenOn && <small>{words.priceSeen} {formatDay(seenOn)}</small>}
      </aside>
    </div>
  );
}
