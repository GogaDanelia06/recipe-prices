"use client";

import Form from "next/form";
import { useState } from "react";
import { MAX_SERVINGS } from "@/domain/servings";
import type { Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import styles from "./controls.module.css";

interface Props {
  lang: Lang;
  amount: string;
  servings: number;
  invalid: boolean;
}

export function BudgetForm({ lang, amount, servings, invalid }: Props) {
  const words = t(lang);
  const [sent, setSent] = useState({ amount, servings });
  const [draft, setDraft] = useState(sent);
  // The back button changes the address, and the form has to follow it.
  if (sent.amount !== amount || sent.servings !== servings) {
    setSent({ amount, servings });
    setDraft({ amount, servings });
  }

  return (
    <Form action={`/${lang}/budget`} scroll={false}>
      <div className={styles.row}>
        <label className={styles.field}>
          {words.budgetLabel}
          <input name="amount" inputMode="decimal" autoComplete="off" placeholder="15" value={draft.amount}
            aria-invalid={invalid} aria-describedby={invalid ? "budget-hint" : undefined}
            onChange={(e) => setDraft({ ...draft, amount: e.target.value })} />
        </label>
        <label className={styles.field}>
          {words.servings}
          <select name="servings" value={draft.servings} onChange={(e) => setDraft({ ...draft, servings: Number(e.target.value) })}>
            {Array.from({ length: MAX_SERVINGS }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
          </select>
        </label>
        <button className={styles.submit}>{words.showDishes}</button>
      </div>
      <p id="budget-hint" className={invalid ? styles.hint : undefined} role="alert">{invalid && words.budgetHint}</p>
    </Form>
  );
}
