import type { Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import styles from "./DemoBanner.module.css";

/** Required on every page that shows a price while prices are invented. */
export const DemoBanner = ({ lang }: { lang: Lang }) => <p className={styles.banner}>{t(lang).demo}</p>;
