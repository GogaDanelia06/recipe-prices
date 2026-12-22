"use client";

import { createContext, use, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { EMPTY_LIST, readList, type SavedList } from "@/domain/list";

const KnownRecipes = createContext<ReadonlySet<string>>(new Set());

/** Every reader must know all recipes, or saving would drop the ones it does not know. */
export function ShoppingListProvider({ recipeIds, children }: { recipeIds: string[]; children: ReactNode }) {
  const known = useMemo(() => new Set(recipeIds), [recipeIds]);
  return <KnownRecipes value={known}>{children}</KnownRecipes>;
}

const KEY = "shopping-list";
const listeners = new Set<() => void>();
/** Holds the list when the browser refuses to store it. */
let unsaved: string | null = null;

function read(): string | null {
  if (unsaved !== null) return unsaved;
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function write(json: string) {
  try {
    localStorage.setItem(KEY, json);
    unsaved = null;
  } catch {
    unsaved = json;
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  // Fires when another tab changes the list.
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

export function useShoppingList() {
  const json = useSyncExternalStore<string | null | undefined>(subscribe, read, () => undefined);
  const known = use(KnownRecipes);
  const list = useMemo(() => (json === undefined ? EMPTY_LIST : readList(json, known)), [json, known]);
  return {
    list,
    /** False while the page has not read the browser's copy yet. */
    ready: json !== undefined,
    update: (change: (list: SavedList) => SavedList) => write(JSON.stringify(change(readList(read(), known)))),
  };
}
