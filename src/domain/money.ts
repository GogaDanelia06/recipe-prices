const MAX_LARI = 100_000;

export const formatLari = (tetri: number): string => `${(tetri / 100).toFixed(2)}₾`;

/** Reads an amount typed by a person; null when it is not a usable price. */
export function parseLari(input: string): number | null {
  const cleaned = input.replace("₾", "").trim().replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const lari = Number(cleaned);
  return lari > 0 && lari <= MAX_LARI ? Math.round(lari * 100) : null;
}
