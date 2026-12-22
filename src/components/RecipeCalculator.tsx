"use client";

import { useState } from "react";
import { costOf, needsFor, waterFor, type CostLine } from "@/domain/cost";
import { formatLari } from "@/domain/money";
import { MAX_SERVINGS, MIN_SERVINGS } from "@/domain/servings";
import type { Catalog, Lang, Recipe } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import { formatAmount, formatDay, methodSize, packText, shopNameOf } from "@/i18n/format";
import { AddToList } from "./AddToList";
import { OldPrice } from "./OldPrice";
import styles from "./RecipeCalculator.module.css";

interface Props {
  recipe: Recipe;
  catalog: Catalog;
  /** The server's date, so the browser's clock cannot change which offers are valid. */
  today: string;
  lang: Lang;
  startServings: number;
  startOwned: string[];
}

export function RecipeCalculator({ recipe, catalog, today, lang, startServings, startOwned }: Props) {
  const words = t(lang);
  const [servings, setServings] = useState(startServings);
  const [owned, setOwned] = useState<ReadonlySet<string>>(new Set(startOwned));
  const [includeBasics, setIncludeBasics] = useState(false);

  const cost = costOf(needsFor(recipe, servings, catalog, owned), catalog, today, includeBasics);
  const ingredients = new Map(catalog.ingredients.map((i) => [i.id, i]));
  const stores = new Map(catalog.stores.map((s) => [s.id, s.name[lang]]));
  const nameOf = (id: string) => ingredients.get(id)?.name[lang] ?? id;
  const amountOf = ({ need }: CostLine) => formatAmount(need.amount, ingredients.get(need.ingredientId)?.unit ?? "g", lang);
  const basics = cost.lines.filter((l) => l.need.kind === "basic");
  const toBuy = cost.lines.filter((l) => l.need.kind !== "basic");

  const water = waterFor(recipe, servings, catalog);
  const waterName = catalog.ingredients.find((i) => i.water)?.name[lang];

  // The oldest date is shown, so no price looks fresher than it is.
  const seenOn = cost.lines.flatMap(({ choice }) => choice?.offer.seenOn ?? []).sort()[0];

  const toggleOwned = (id: string) => {
    const next = new Set(owned);
    if (!next.delete(id)) next.add(id);
    setOwned(next);
  };

  const offerText = ({ choice }: CostLine) =>
    choice && `${packText(choice, lang)}, ${stores.get(choice.offer.storeId)}`;

  return (
    <section className={styles.panel} aria-labelledby="ingredients">
      <div className={styles.top}>
        <h2 id="ingredients">{words.ingredients}</h2>
        <div className={styles.stepper} role="group" aria-label={words.servings}>
          <button aria-label={words.fewerServings} disabled={servings === MIN_SERVINGS} onClick={() => setServings(servings - 1)}>−</button>
          <span aria-live="polite"><b data-testid="servings">{servings}</b> {words.servings.toLowerCase()}</span>
          <button aria-label={words.moreServings} disabled={servings === MAX_SERVINGS} onClick={() => setServings(servings + 1)}>+</button>
        </div>
      </div>

      {servings !== recipe.servings && (
        <button className={styles.size} onClick={() => setServings(recipe.servings)}>{methodSize(recipe.servings, lang)}</button>
      )}
      <p className={styles.hint}>{words.tickHint}</p>
      <ul className={styles.lines}>
        {toBuy.map((line) => {
          const { need, choice } = line;
          const free = need.kind === "owned" || need.kind === "optional";
          return (
            <li key={need.ingredientId} data-testid={`line-${need.ingredientId}`} data-free={free}>
              <label className={styles.have}>
                <input type="checkbox" checked={owned.has(need.ingredientId)} onChange={() => toggleOwned(need.ingredientId)}
                  aria-label={`${words.haveThis}: ${nameOf(need.ingredientId)}`} />
              </label>
              <div className={styles.food}>
                <b>{nameOf(need.ingredientId)}</b> <span>{amountOf(line)}</span>
                <small>
                  {need.kind === "owned" ? words.atHomeAlready : need.kind === "optional" ? words.optional : offerText(line) ?? `${words.noPrice}: ${nameOf(need.ingredientId)}`}
                </small>
                {need.kind === "buy" && shopNameOf(choice) && <small lang="ka">{shopNameOf(choice)}</small>}
              </div>
              {need.kind === "buy" && choice && (
                <div className={styles.price}>
                  <OldPrice choice={choice} />
                  <b>{formatLari(choice.pay)}</b>
                </div>
              )}
            </li>
          );
        })}
        {water > 0 && (
          <li data-testid="line-water" data-free>
            <span className={styles.have} />
            <div className={styles.food}><b>{waterName}</b> <span>{formatAmount(water, "ml", lang)}</span><small>{words.notInPrice}</small></div>
          </li>
        )}
      </ul>

      {basics.length > 0 && (
        <div className={styles.basics}>
          <h3>{words.basicsTitle}</h3>
          <p>{basics.map((line) => `${nameOf(line.need.ingredientId)} (${amountOf(line)})`).join(", ")}. {words.basicsNote}</p>
          <label><input type="checkbox" checked={includeBasics} onChange={() => setIncludeBasics(!includeBasics)} /> {words.includeBasics}</label>
        </div>
      )}

      {cost.missing.length > 0 && (
        <p className={styles.missing} data-testid="missing">{words.noPrice}: {cost.missing.map(nameOf).join(", ")}</p>
      )}
      <div className={styles.total} aria-live="polite">
        <span>{words.pay}</span>
        <strong data-testid="pay-total">{cost.missing.length > 0 && `${words.from} `}{formatLari(cost.pay)}</strong>
      </div>
      <p className={styles.used} data-testid="used-total">{words.used}: <b>{formatLari(cost.used)}</b>. {words.whyMore}</p>
      <AddToList lang={lang} entry={{ recipeId: recipe.id, servings, owned: [...owned] }} neededIds={cost.lines.filter((l) => l.need.kind !== "optional").map((l) => l.need.ingredientId)} />
      {seenOn && <p className={styles.seen}>{words.priceSeen} {formatDay(seenOn)}</p>}
    </section>
  );
}
