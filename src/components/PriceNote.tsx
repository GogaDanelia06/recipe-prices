import { getCatalog } from "@/data";
import type { Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import { formatDay } from "@/i18n/format";
import { DemoBanner } from "./DemoBanner";
import styles from "./DemoBanner.module.css";

/** Required on every page that shows a price: how old real prices are, or that they are invented. */
export async function PriceNote({ lang }: { lang: Lang }) {
  const { stores, offers } = await getCatalog();
  if (stores.some((s) => s.demo)) return <DemoBanner lang={lang} />;
  const words = t(lang);
  const newest = offers.map((o) => o.seenOn).sort().at(-1);
  return newest ? <p className={styles.banner}>{words.priceSeen} {formatDay(newest)}. {words.mayVary}</p> : null;
}
