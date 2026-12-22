import type { Match, Offer, Product, Store, StoreId } from "@/domain/types";
import { ingredients } from "./ingredients";
import { sizeText } from "./products";
import links from "./real/links.json" with { type: "json" };
import prices from "./real/prices.json" with { type: "json" };

interface Link {
  ingredientId: string;
  store: string;
  sku: string;
  /** Exactly as the store writes it. A changed name may mean a changed pack. */
  name: string;
  /** In the ingredient's unit. For canned food, an estimate of the drained weight. */
  size: number;
  soldBy: string;
  /** For food priced by the kilo but used by the piece: one piece as a share of the priced amount. */
  share?: number;
}

export const realStores: Store[] = [
  { id: "nabiji", name: { ka: "2 ნაბიჯი", en: "2 Nabiji" }, demo: false },
  { id: "agrohub", name: { ka: "აგროჰაბი", en: "Agrohub" }, demo: false },
  { id: "europroduct", name: { ka: "ევროპროდუქტი", en: "Europroduct" }, demo: false },
];

const known = new Map(ingredients.map((i) => [i.id, i]));
const productId = ({ store, sku }: { store: string; sku: string }) => `${store}:${sku}`;

export const realProducts: Product[] = (links as Link[]).map((link) => {
  const ingredient = known.get(link.ingredientId);
  if (!ingredient) throw new Error(`${productId(link)} is linked to an unknown ingredient: ${link.ingredientId}`);
  const { name, unit } = ingredient;
  return {
    id: productId(link),
    name: { ka: `${name.ka}, ${sizeText(link.size, unit, "ka")}`, en: `${name.en}, ${sizeText(link.size, unit, "en")}` },
    shopName: link.name,
    packSize: link.size,
    unit,
    soldBy: link.soldBy === "weight" ? "weight" : "pack",
  };
});

export const realMatches: Match[] = links.map((link) => ({ productId: productId(link), ingredientId: link.ingredientId, status: "approved" }));

export const realOffers: Offer[] = prices.map(({ store, sku, ...offer }) => ({ ...offer, productId: productId({ store, sku }), storeId: store as StoreId }));
