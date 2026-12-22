"use client";

import { useState } from "react";
import { readIds } from "@/domain/query";
import type { Lang, Text } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import styles from "./controls.module.css";
import { useQueryState } from "./useQueryState";

export function IngredientPicker({ foods, lang }: { foods: { id: string; name: Text }[]; lang: Lang }) {
  const words = t(lang);
  const [search, setSearch] = useState("");
  const { params, set } = useQueryState("replace");
  const owned = readIds(params.get("have") ?? undefined, foods.map((f) => f.id));
  const wanted = search.trim().toLowerCase();
  const found = foods.filter(({ name }) => Object.values(name).some((text) => text.toLowerCase().includes(wanted)));
  const toggle = (id: string) => set("have", (owned.includes(id) ? owned.filter((o) => o !== id) : [...owned, id]).join(","));

  return (
    <>
      <div className={styles.row}>
        <label className={`${styles.field} ${styles.search}`}>
          {words.searchFood}
          <input type="search" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
      </div>
      <fieldset className={`${styles.chips} ${styles.food}`}>
        <legend>{words.atHomeTitle}</legend>
        <div>
          {found.map(({ id, name }) => (
            <label key={id} className={styles.chip}>
              <input type="checkbox" value={id} checked={owned.includes(id)} onChange={() => toggle(id)} />
              {name[lang]}
            </label>
          ))}
        </div>
        <p role="status">{found.length === 0 && words.noFood}</p>
      </fieldset>
      {owned.length > 0 && <button className={styles.clear} onClick={() => set("have", "")}>{words.clearFood} ({owned.length})</button>}
    </>
  );
}
