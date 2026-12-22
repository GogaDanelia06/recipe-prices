"use client";

import { SORTS } from "@/domain/discover";
import { HEALTH_LABELS, PRICE_LIMITS, readFilters, TIME_LIMITS } from "@/domain/query";
import { MEALS, type Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import styles from "./controls.module.css";
import { useQueryState } from "./useQueryState";

export function RecipeFilters({ lang }: { lang: Lang }) {
  const words = t(lang);
  const { params, set } = useQueryState("push");
  const { filters, sort } = readFilters(Object.fromEntries(params));
  const selects = [
    { name: "meal", label: words.meal, value: filters.meal, options: MEALS.map((id) => [id, words[id]]) },
    { name: "price", label: words.price, value: filters.maxPrice && String(filters.maxPrice / 100), options: PRICE_LIMITS.map((n) => [n, `${words.upTo} ${n}₾`]) },
    { name: "time", label: words.time, value: filters.maxMinutes && String(filters.maxMinutes), options: TIME_LIMITS.map((n) => [n, `${words.upTo} ${n} ${words.minutes}`]) },
  ];

  return (
    <div className={styles.row}>
      <fieldset className={styles.chips}>
        <legend>{words.health}</legend>
        <div>
          {(["", ...HEALTH_LABELS] as const).map((id) => (
            <label key={id} className={styles.chip}>
              <input type="radio" name="health" checked={(filters.health ?? "") === id} onChange={() => set("health", id)} />
              {id ? words[id] : words.all}
            </label>
          ))}
        </div>
      </fieldset>
      {selects.map(({ name, label, value, options }) => (
        <label key={name} className={styles.field}>
          {label}
          <select value={value ?? ""} onChange={(e) => set(name, e.target.value)}>
            <option value="">{words.any}</option>
            {options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}
          </select>
        </label>
      ))}
      <label className={styles.field}>
        {words.sort}
        <select value={sort} onChange={(e) => set("sort", e.target.value === "cheapest" ? "" : e.target.value)}>
          {SORTS.map((id) => <option key={id} value={id}>{words[id]}</option>)}
        </select>
      </label>
    </div>
  );
}
