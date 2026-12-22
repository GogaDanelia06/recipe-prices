/** A change bigger than this in one update is more often a mistake than a real price. */
const BIG_CHANGE = 0.7;

const key = ({ store, sku }) => `${store}:${sku}`;

/**
 * @param links products a person has linked to ingredients
 * @param collected today's list for each store, or null when there is none
 * @param previous the prices now on the site
 */
export function mergePrices(links, collected, previous) {
  const before = new Map(previous.map((p) => [key(p), p]));
  const warnings = [];
  const prices = links.flatMap((link) => {
    const last = before.get(key(link));
    const keep = last ? [last] : [];
    const list = collected[link.store];
    const found = list?.items.find((i) => i.sku === link.sku);
    if (!found) return keep;
    if (found.name !== link.name) {
      warnings.push(`${key(link)}: "${link.name}" is now called "${found.name}"`);
      return keep;
    }
    const share = link.share ?? 1;
    const price = Math.round(found.price * share);
    if (last && Math.abs(price / last.price - 1) > BIG_CHANGE) {
      warnings.push(`${key(link)}: ${link.name} went from ${last.price} to ${price} tetri`);
      return keep;
    }
    const oldPrice = found.oldPrice && Math.round(found.oldPrice * share);
    return [{ store: link.store, sku: link.sku, price, ...(oldPrice > price && { oldPrice }), seenOn: list.seenOn, url: found.url }];
  });
  return { prices, warnings };
}
