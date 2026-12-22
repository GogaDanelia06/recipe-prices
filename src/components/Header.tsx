"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import { formatCount } from "@/i18n/format";
import styles from "./Header.module.css";
import { useShoppingList } from "./useShoppingList";

const OTHER: Record<Lang, { lang: Lang; name: string }> = { ka: { lang: "en", name: "English" }, en: { lang: "ka", name: "ქართული" } };

export function Header({ lang }: { lang: Lang }) {
  const words = t(lang);
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const count = useShoppingList().list.recipes.length;
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const other = OTHER[lang];
  const links = [
    { href: `/${lang}/recipes`, label: words.recipes },
    { href: `/${lang}/budget`, label: words.budget },
    { href: `/${lang}/discounts`, label: words.discounts },
    { href: `/${lang}/at-home`, label: words.atHome },
  ];

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className={styles.bar}>
      <a className={styles.skip} href="#content">{words.skip}</a>
      <Link className={styles.brand} href={`/${lang}`}>{words.brand}</Link>
      <nav id="main-menu" className={styles.nav} data-open={open} aria-label={words.mainMenu}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </nav>
      <Link className={styles.list} href={`/${lang}/list`} aria-current={pathname === `/${lang}/list` ? "page" : undefined}
        aria-label={count > 0 ? `${words.listTitle}: ${formatCount(count, lang)}` : words.listTitle}>
        {words.list}{count > 0 && <b>{count}</b>}
      </Link>
      <Link className={styles.lang} href={`/${other.lang}${pathname.slice(3)}${query && `?${query}`}`} lang={other.lang} hrefLang={other.lang}>
        {other.name}
      </Link>
      <button ref={button} className={styles.menu} aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>
        {words.menu}
      </button>
    </header>
  );
}
