import { notFound } from "next/navigation";
import { LANGS, type Lang } from "@/domain/types";

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

/** Pages call this first, so an unknown language becomes a 404. */
export async function langFrom(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}

export const otherLang = (lang: Lang): Lang => (lang === "ka" ? "en" : "ka");
