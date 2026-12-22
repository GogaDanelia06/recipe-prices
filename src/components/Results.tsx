import type { ReactNode } from "react";
import styles from "./Results.module.css";

/** The heading is announced when the results change. */
export const Results = ({ title, text, children }: { title: string; text?: string; children?: ReactNode }) => (
  <section className={styles.results}>
    <h2 aria-live="polite">{title}</h2>
    {text && <p>{text}</p>}
    {children}
  </section>
);
