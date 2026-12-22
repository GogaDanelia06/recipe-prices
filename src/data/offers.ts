import { addDays } from "@/domain/offers";
import type { Offer } from "@/domain/types";
import { DEMO_PRICES, demoProductId } from "./products";

/** Dates are counted from today, so demo prices never all expire at once. */
export function demoOffers(today: string): Offer[] {
  return Object.entries(DEMO_PRICES).flatMap(([ingredientId, prices]) =>
    prices.map((demo) => ({
      productId: demoProductId(ingredientId, demo),
      storeId: demo.store,
      price: demo.price,
      seenOn: addDays(today, -(demo.seen ?? 0)),
      ...(demo.oldPrice !== undefined && { oldPrice: demo.oldPrice }),
      ...(demo.ends !== undefined && { endsOn: addDays(today, demo.ends) }),
    })));
}
