import type { ReactNode } from "react";
import type { Lang } from "@/domain/types";
import { DemoBanner } from "./DemoBanner";
import styles from "./PageIntro.module.css";

interface Props {
  title: string;
  text: string;
  lang: Lang;
  children?: ReactNode;
}

export const PageIntro = ({ title, text, lang, children }: Props) => (
  <header className={styles.intro}>
    <div className={styles.top}>
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <DemoBanner lang={lang} />
    </div>
    {children}
  </header>
);
