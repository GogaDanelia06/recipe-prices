import type { Choice } from "@/domain/cost";
import type { HealthReason } from "@/domain/health";
import { formatLari } from "@/domain/money";
import type { Lang, Text, Unit } from "@/domain/types";
import { t } from "./dictionary";

const UNIT_NAMES: Record<Unit, Text> = { g: { ka: "გ", en: "g" }, ml: { ka: "მლ", en: "ml" }, pc: { ka: "ც", en: "pc" } };

/** Pieces keep quarters (0.25 lemon); weights are rounded sensibly. */
export function formatAmount(amount: number, unit: Unit, lang: Lang): string {
  const rounded = unit === "pc" ? Math.round(amount * 100) / 100 : amount < 10 ? Math.round(amount * 10) / 10 : Math.round(amount);
  return `${rounded} ${UNIT_NAMES[unit][lang]}`;
}

/** The store's own product name, for finding it on the shelf. */
export const shopNameOf = (choice: Choice | null): string | undefined => choice?.product.shopName;

export const formatCount = (count: number, lang: Lang): string =>
  `${count} ${count === 1 ? t(lang).recipeOne : t(lang).recipeMany}`;

/** The pack to buy, or the price per kilo for food sold by weight. */
export function packText({ product, offer, packs }: Choice, lang: Lang): string {
  if (packs !== null) return `${product.name[lang]}${packs > 1 ? `\u00a0×\u00a0${packs}` : ""}`;
  const { byWeight, perKilo } = t(lang);
  const price = formatLari(Math.round((offer.price / product.packSize) * 1000));
  return `${byWeight}, ${lang === "ka" ? `${perKilo} ${price}` : `${price} ${perKilo}`}`;
}

export const formatServings = (count: number, lang: Lang): string =>
  lang === "ka" ? `${count} ულუფა` : `${count} ${count === 1 ? "serving" : "servings"}`;

export const methodFor = (count: number, lang: Lang): string =>
  lang === "ka" ? `ნაბიჯები და დრო ${formatServings(count, lang)}ზეა გათვლილი.` : `The steps and times are for ${formatServings(count, lang)}.`;

export const methodSize = (count: number, lang: Lang): string =>
  lang === "ka" ? `აირჩიე ${formatServings(count, lang)}, როგორც მომზადების აღწერაშია` : `Change to ${formatServings(count, lang)}, as in the method`;

export const payAtStores = (count: number, lang: Lang): string =>
  lang === "ka" ? `${count} მაღაზიაში გადაიხდი` : `You pay at ${count} ${count === 1 ? "store" : "stores"}`;

export const shortText = (amount: string, lang: Lang): string => (lang === "ka" ? `აკლია ${amount}` : `${amount} more`);

export const formatDay = (day: string): string => day.split("-").reverse().join(".");

const HIGH: Record<HealthReason["id"], Text> = {
  fat: { ka: "ბევრი ცხიმი", en: "High in fat" },
  saturated: { ka: "ბევრი ნაჯერი ცხიმი", en: "High in saturated fat" },
  sugar: { ka: "ბევრი შაქარი", en: "High in sugar" },
  salt: { ka: "ბევრი მარილი", en: "High in salt" },
  calories: { ka: "800-ზე მეტი კალორია ულუფაში", en: "More than 800 kcal per serving" },
  protein: { ka: "ბევრი ცილა", en: "Plenty of protein" },
  plants: { ka: "ნახევარზე მეტი ბოსტნეული, ხილი ან პარკოსანია", en: "At least half is vegetables, fruit or beans" },
  fried: { ka: "ღრმა ზეთშია შემწვარი", en: "Deep fried" },
};
const SOME: Partial<Record<HealthReason["id"], Text>> = {
  fat: { ka: "ზომიერი ცხიმი", en: "Some fat" },
  saturated: { ka: "ზომიერი ნაჯერი ცხიმი", en: "Some saturated fat" },
  sugar: { ka: "ზომიერი შაქარი", en: "Some sugar" },
  salt: { ka: "ზომიერი მარილი", en: "Some salt" },
};

export const reasonText = ({ id, points }: HealthReason, lang: Lang): string =>
  ((points === 1 && SOME[id]) || HIGH[id])[lang];
