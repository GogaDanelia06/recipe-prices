export type Lang = "ka" | "en";
export type Text = Record<Lang, string>;

export type ClusterId =
  | "rice" | "chicken" | "chickpeas" | "cucumber" | "tomato" | "egg" | "basil" | "lemon";

export interface Product {
  id: ClusterId;
  name: Text;
  /** Demo price paid for the whole pack, in lari. */
  price: number;
  oldPrice?: number;
  /** Share of the pack this recipe uses. */
  used: number;
  store: "A" | "B" | "C";
}

/** Order here is the order in which products drop into the bowl. Prices are invented. */
export const PRODUCTS: Product[] = [
  { id: "rice", name: { ka: "ბრინჯი, 800 გ", en: "Rice, 800 g" }, price: 2.4, used: 150 / 800, store: "B" },
  { id: "chicken", name: { ka: "ქათმის ფილე, 500 გ", en: "Chicken fillet, 500 g" }, price: 3.99, oldPrice: 5.6, used: 0.5, store: "A" },
  { id: "chickpeas", name: { ka: "მუხუდო, 400 გ", en: "Chickpeas, 400 g" }, price: 1.95, used: 0.5, store: "B" },
  { id: "cucumber", name: { ka: "კიტრი, 300 გ", en: "Cucumber, 300 g" }, price: 0.9, used: 1, store: "C" },
  { id: "tomato", name: { ka: "ჩერი პომიდორი, 250 გ", en: "Cherry tomatoes, 250 g" }, price: 2.8, oldPrice: 4.1, used: 1, store: "A" },
  { id: "egg", name: { ka: "კვერცხი, 2 ცალი", en: "Eggs, 2" }, price: 0.9, used: 1, store: "C" },
  { id: "basil", name: { ka: "რეჰანი, 1 კონა", en: "Basil, 1 bunch" }, price: 0.8, used: 0.5, store: "C" },
  { id: "lemon", name: { ka: "ლიმონი, 1 ცალი", en: "Lemon, 1" }, price: 0.7, used: 0.5, store: "C" },
];

export const SERVINGS = 2;
/** Rough estimate from the amounts used; the real site will calculate it. */
export const KCAL_PER_SERVING = 650;

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
export const payTotal = (count: number) => sum(PRODUCTS.slice(0, count).map((p) => p.price));
export const usedTotal = sum(PRODUCTS.map((p) => p.price * p.used));
export const lari = (value: number) => `${value.toFixed(2)}₾`;
export const discount = (p: Product) =>
  p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

export const T = {
  brand: { ka: "სადილი", en: "Sadili" },
  demo: { ka: "საცდელი ვერსია, დემო ფასები", en: "Trial version, demo prices" },
  headA: { ka: "გემრიელი სადილი", en: "A good dinner" },
  headB: { ka: "დღევანდელ ფასად", en: "at today’s prices" },
  sub: {
    ka: "აირჩიე კერძი და ნახე, რა პროდუქტი გჭირდება, სად ღირს ყველაზე იაფად და რამდენი დაგიჯდება.",
    en: "Choose a dish and see which products you need, where they cost least, and what you’ll pay.",
  },
  cta: { ka: "ააწყვე ეს კერძი", en: "Build this dish" },
  dish: { ka: "ბრინჯის ბოული ქათმით", en: "Chicken rice bowl" },
  servings: { ka: `${SERVINGS} ულუფა`, en: `${SERVINGS} servings` },
  products: { ka: "პროდუქტი", en: "products" },
  kcal: { ka: "კკალ ულუფაში", en: "kcal per serving" },
  store: { ka: "დემო მაღაზია", en: "Demo store" },
  pay: { ka: "მაღაზიაში გადაიხდი", en: "You pay at the store" },
  used: { ka: "აქედან ამ კერძში გამოიყენებ", en: "Of that, this dish uses" },
  replay: { ka: "თავიდან ნახვა", en: "Watch again" },
  waysTitle: { ka: "საიდან დავიწყოთ?", en: "Where do you want to start?" },
  menu: { ka: "მთავარი მენიუ", en: "Main menu" },
} satisfies Record<string, Text>;

export const WAYS: { id: string; nav: Text; title: Text; body: Text }[] = [
  { id: "recipes", nav: { ka: "რეცეპტები", en: "Recipes" }, title: { ka: "აირჩიე რეცეპტი", en: "Choose a recipe" },
    body: { ka: "ჯანსაღი, ჩვეულებრივი ან ჯანკ ფუდი, იაფიდან ძვირისკენ.", en: "Healthy, normal or junk, cheapest first." } },
  { id: "budget", nav: { ka: "ბიუჯეტი", en: "Budget" }, title: { ka: "შეიყვანე ბიუჯეტი", en: "Enter your budget" },
    body: { ka: "მაგალითად, რა მომზადდება 15 ლარით ორი ადამიანისთვის.", en: "For example, what 15₾ can cook for two people." } },
  { id: "discounts", nav: { ka: "ფასდაკლებები", en: "Discounts" }, title: { ka: "დაიწყე ფასდაკლებებით", en: "Start from discounts" },
    body: { ka: "ნახე, რა გაიაფდა დღეს და რა მომზადდება მისგან.", en: "See what is cheaper today and what you can cook with it." } },
  { id: "home", nav: { ka: "რა მაქვს სახლში", en: "Food at home" }, title: { ka: "მონიშნე, რაც სახლში გაქვს", en: "Pick the food you have" },
    body: { ka: "გაჩვენებთ, რა გაკლია და რა დაჯდება მისი ყიდვა.", en: "We show what is missing and what it costs to buy." } },
];
