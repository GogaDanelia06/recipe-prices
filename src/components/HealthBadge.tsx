import type { HealthLabel } from "@/domain/health";
import type { Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import styles from "./HealthBadge.module.css";

export const HealthBadge = ({ label, lang }: { label: HealthLabel; lang: Lang }) => (
  <span className={styles.badge} data-label={label}>{t(lang)[label]}</span>
);
