import type { Match, Product, Store, StoreId, Unit } from "@/domain/types";
import { ingredients } from "./ingredients";

export const stores: Store[] = [
  { id: "a", name: { ka: "დემო მაღაზია A", en: "Demo store A" }, demo: true },
  { id: "b", name: { ka: "დემო მაღაზია B", en: "Demo store B" }, demo: true },
  { id: "c", name: { ka: "დემო მაღაზია C", en: "Demo store C" }, demo: true },
];

export interface DemoPrice {
  size: number;
  store: StoreId;
  /** Tetri. */
  price: number;
  oldPrice?: number;
  byWeight?: true;
  /** Days since the price was seen; 0 is today. */
  seen?: number;
  /** Days until the offer ends; negative means it has ended. */
  ends?: number;
}

const pack = (size: number, store: StoreId, price: number, extra: Partial<DemoPrice> = {}): DemoPrice => ({ size, store, price, ...extra });
const kilo = (store: StoreId, price: number, extra: Partial<DemoPrice> = {}): DemoPrice => ({ size: 1000, store, price, byWeight: true, ...extra });
const sale = (oldPrice: number, ends = 4): Partial<DemoPrice> => ({ oldPrice, ends });

/** Every price here is invented. Real ones arrive in phase 2. */
export const DEMO_PRICES: Record<string, DemoPrice[]> = {
  egg: [pack(1, "c", 45), pack(10, "a", 420, sale(550)), pack(30, "b", 1290)],
  butter: [pack(200, "a", 620), pack(400, "b", 1150)],
  milk: [pack(1000, "b", 390), pack(2000, "a", 720, sale(860))],
  yogurt: [pack(450, "c", 260), pack(800, "a", 430)],
  "sour-cream": [pack(200, "b", 290), pack(400, "a", 490, sale(620))],
  feta: [pack(200, "a", 690, sale(890)), pack(400, "b", 1450)],
  "imeretian-cheese": [kilo("c", 1790), pack(500, "a", 990)],
  parmesan: [pack(100, "a", 890), pack(200, "b", 1690)],
  flour: [pack(1000, "b", 220), pack(2000, "a", 390)],
  "corn-flour": [pack(1000, "c", 260), pack(500, "b", 190)],
  yeast: [pack(11, "b", 90), pack(100, "a", 480)],
  "baking-powder": [pack(18, "b", 60), pack(100, "a", 290)],
  oats: [pack(500, "b", 240), pack(400, "a", 220, sale(310))],
  rice: [pack(800, "b", 240), pack(1500, "a", 520), pack(800, "c", 199, { seen: 4, ends: -1 })],
  buckwheat: [pack(800, "b", 390), pack(400, "a", 230)],
  pasta: [pack(500, "a", 199, sale(290)), pack(400, "b", 199)],
  bread: [pack(400, "c", 140), pack(600, "a", 230)],
  "burger-bun": [pack(4, "a", 360), pack(6, "b", 520)],
  "hot-dog-bun": [pack(4, "a", 340), pack(6, "b", 490)],
  sausage: [pack(400, "a", 690, sale(920)), pack(300, "b", 640)],
  "minced-beef": [pack(500, "a", 1090), kilo("c", 2250)],
  beef: [kilo("c", 2690), pack(700, "a", 1990, sale(2350))],
  chicken: [pack(500, "a", 399, sale(560)), pack(900, "b", 790), pack(500, "c", 349, { seen: 9 })],
  "chicken-legs": [kilo("b", 890), pack(1200, "a", 990, sale(1290))],
  trout: [kilo("c", 1890), pack(700, "a", 1450)],
  tuna: [pack(140, "b", 520), pack(280, "a", 890, sale(1190))],
  chickpeas: [pack(240, "b", 195), pack(480, "a", 360)],
  "red-beans": [pack(800, "c", 520), pack(500, "b", 390)],
  "white-beans": [pack(240, "b", 190), pack(480, "a", 350)],
  "red-lentils": [pack(500, "b", 340), pack(800, "a", 560)],
  potato: [kilo("c", 160), pack(2500, "b", 350, sale(430))],
  onion: [kilo("c", 140), pack(1000, "b", 170)],
  garlic: [pack(50, "c", 60), pack(200, "b", 210)],
  carrot: [kilo("c", 170), pack(1000, "a", 210)],
  tomato: [kilo("c", 490), kilo("a", 450, sale(620))],
  "cherry-tomato": [pack(250, "a", 280, sale(410)), pack(500, "b", 690)],
  "canned-tomato": [pack(400, "b", 260), pack(800, "a", 460)],
  "tomato-paste": [pack(70, "b", 110), pack(400, "a", 390)],
  cucumber: [kilo("c", 300), pack(500, "b", 260)],
  "bell-pepper": [kilo("c", 690), pack(400, "a", 390)],
  eggplant: [kilo("c", 420), kilo("b", 390, sale(520))],
  mushrooms: [pack(300, "a", 390, sale(490)), kilo("c", 1390)],
  pumpkin: [kilo("c", 220), kilo("b", 260)],
  spinach: [pack(250, "c", 190), pack(500, "b", 420)],
  lettuce: [pack(200, "a", 290), pack(300, "b", 460)],
  lemon: [pack(1, "c", 70), pack(4, "b", 290)],
  apple: [kilo("c", 240), pack(1500, "a", 390)],
  banana: [kilo("b", 420), kilo("a", 390, sale(520))],
  coriander: [pack(40, "c", 60), pack(30, "a", 90)],
  parsley: [pack(40, "c", 60), pack(30, "a", 90)],
  dill: [pack(40, "c", 60), pack(30, "a", 90)],
  basil: [pack(40, "c", 80), pack(30, "a", 120)],
  walnuts: [kilo("c", 2890), pack(200, "a", 690)],
  honey: [pack(250, "c", 890), pack(500, "a", 1590)],
  cocoa: [pack(100, "b", 420), pack(200, "a", 790)],
  "dark-chocolate": [pack(100, "a", 390, sale(520)), pack(200, "b", 890)],
  "grape-juice": [pack(1000, "b", 450), pack(2000, "a", 820)],
  olives: [pack(150, "b", 390), pack(300, "a", 650, sale(790))],
  tahini: [pack(300, "a", 1290, { seen: 12 })],
  mayonnaise: [pack(200, "b", 270), pack(400, "a", 450)],
  ketchup: [pack(250, "b", 290), pack(500, "a", 460, sale(590))],
  mustard: [pack(140, "b", 210), pack(200, "a", 320)],
  vinegar: [pack(500, "c", 240), pack(1000, "a", 430)],
  "khmeli-suneli": [pack(20, "c", 80), pack(50, "a", 220)],
  cinnamon: [pack(15, "b", 90), pack(50, "a", 260)],
  cumin: [pack(20, "b", 110), pack(50, "a", 270)],
  paprika: [pack(20, "b", 90), pack(50, "a", 220)],
  salt: [pack(1000, "b", 90)],
  pepper: [pack(20, "b", 120), pack(50, "a", 290)],
  sugar: [pack(1000, "b", 290), pack(5000, "a", 1390)],
  "sunflower-oil": [pack(1000, "b", 590, sale(720)), pack(3000, "a", 1890)],
  "olive-oil": [pack(500, "a", 1890), pack(250, "b", 1090)],
  pork: [kilo("c", 1890), pack(600, "a", 1290)],
  sulguni: [pack(400, "a", 990), kilo("c", 2390)],
  "cottage-cheese": [pack(200, "b", 340), pack(400, "a", 590, sale(720))],
  cream: [pack(200, "b", 420), pack(500, "a", 890)],
  mozzarella: [pack(125, "b", 490), pack(250, "a", 890)],
  zucchini: [kilo("c", 390)],
  cabbage: [kilo("c", 120)],
  beetroot: [kilo("c", 180)],
  broccoli: [pack(400, "b", 590), kilo("c", 1390)],
  lavash: [pack(300, "a", 220)],
  "chicken-wings": [pack(1000, "a", 1090), kilo("b", 1190)],
  "chicken-liver": [pack(500, "b", 420)],
  corn: [pack(285, "a", 270)],
  "green-peas": [pack(240, "a", 260), pack(400, "b", 390)],
  avocado: [kilo("c", 1290)],
  "soy-sauce": [pack(150, "b", 320), pack(500, "a", 690)],
  raisins: [pack(200, "a", 380)],
  bacon: [pack(150, "a", 690, sale(890))],
  salmon: [pack(400, "a", 2190), kilo("c", 5900)],
  "spring-onion": [pack(50, "c", 110)],
};

const SIZE_NAMES: Record<Unit, [small: { ka: string; en: string }, large?: { ka: string; en: string }]> = {
  g: [{ ka: "გ", en: "g" }, { ka: "კგ", en: "kg" }],
  ml: [{ ka: "მლ", en: "ml" }, { ka: "ლ", en: "l" }],
  pc: [{ ka: "ც", en: "pc" }],
};

export const demoProductId = (ingredientId: string, { size, store }: DemoPrice) => `${ingredientId}-${size}-${store}`;

export function sizeText(size: number, unit: Unit, lang: "ka" | "en") {
  const [small, large] = SIZE_NAMES[unit];
  return large && size >= 1000 ? `${size / 1000} ${large[lang]}` : `${size} ${small[lang]}`;
}

export const products: Product[] = ingredients.flatMap(({ id, name, unit }) =>
  (DEMO_PRICES[id] ?? []).map((price) => ({
    id: demoProductId(id, price),
    name: { ka: `${name.ka}, ${sizeText(price.size, unit, "ka")}`, en: `${name.en}, ${sizeText(price.size, unit, "en")}` },
    packSize: price.size,
    unit,
    soldBy: price.byWeight ? "weight" : "pack",
  })));

export const matches: Match[] = Object.entries(DEMO_PRICES).flatMap(([ingredientId, prices]) =>
  prices.map((price) => ({ productId: demoProductId(ingredientId, price), ingredientId, status: "approved" })));
