import type { Offer } from "./types";

const MAX_AGE_DAYS = 7;
const DAY_MS = 86_400_000;
const tbilisi = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tbilisi", year: "numeric", month: "2-digit", day: "2-digit" });

/** Today's date in Tbilisi as YYYY-MM-DD, whatever the server's time zone. */
export const tbilisiDate = (now: Date): string => tbilisi.format(now);

export const addDays = (day: string, days: number): string =>
  new Date(Date.parse(day) + days * DAY_MS).toISOString().slice(0, 10);

export function isValidOffer(offer: Offer, today: string): boolean {
  if (offer.endsOn && offer.endsOn < today) return false;
  return addDays(offer.seenOn, MAX_AGE_DAYS) >= today;
}
