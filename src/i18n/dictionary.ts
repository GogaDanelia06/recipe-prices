import type { Lang, Text } from "@/domain/types";

const words = {
  brand: { ka: "სადილი", en: "Sadili" },
  siteAbout: { ka: "რეცეპტები დღევანდელი ფასებით", en: "Recipes at today’s prices" },
  menu: { ka: "მენიუ", en: "Menu" },
  mainMenu: { ka: "მთავარი მენიუ", en: "Main menu" },
  recipes: { ka: "რეცეპტები", en: "Recipes" },
  budget: { ka: "ბიუჯეტი", en: "Budget" },
  discounts: { ka: "ფასდაკლებები", en: "Discounts" },
  atHome: { ka: "რა მაქვს სახლში", en: "Food at home" },
  skip: { ka: "მთავარ შინაარსზე გადასვლა", en: "Skip to content" },
  demo: { ka: "დემო ფასებია და არა ნამდვილი", en: "Demo prices, not real ones" },
  draft: { ka: "მონახაზი", en: "Draft" },
  healthy: { ka: "ჯანსაღი", en: "Healthy" },
  normal: { ka: "ჩვეულებრივი", en: "Normal" },
  junk: { ka: "ჯანკ ფუდი", en: "Junk food" },
  minutes: { ka: "წთ", en: "min" },
  servings: { ka: "ულუფა", en: "Servings" },
  moreServings: { ka: "მეტი ულუფა", en: "More servings" },
  fewerServings: { ka: "ნაკლები ულუფა", en: "Fewer servings" },
  ingredients: { ka: "რა დაგჭირდება", en: "What you need" },
  haveThis: { ka: "უკვე მაქვს", en: "I have this" },
  tickHint: { ka: "მონიშნე, რაც უკვე გაქვს, და ფასს გამოვაკლებთ.", en: "Tick what you already have and we take it off the price." },
  optional: { ka: "სურვილისამებრ", en: "optional" },
  atHomeAlready: { ka: "სახლში გაქვს", en: "you have it" },
  byWeight: { ka: "წონით", en: "by weight" },
  perKilo: { ka: "1 კგ", en: "per kg" },
  basicsTitle: { ka: "ალბათ სახლში გაქვს", en: "You probably have this" },
  basicsNote: { ka: "მცირე რაოდენობაა, ამიტომ ჯამში არ შედის.", en: "Small amounts, so they are not in the total." },
  includeBasics: { ka: "ჯამში ესეც ჩათვალე", en: "Include basics in the total" },
  noPrice: { ka: "ფასი არ გვაქვს", en: "No price for" },
  from: { ka: "სულ მცირე", en: "from" },
  pay: { ka: "მაღაზიაში გადაიხდი", en: "You pay at the store" },
  used: { ka: "აქედან ამ კერძში გამოიყენებ", en: "Of that, this dish uses" },
  whyMore: { ka: "მაღაზიაში მთლიან შეფუთვას ყიდულობ, ამიტომ ნაწილი სახლში დაგრჩება.", en: "Stores sell whole packs, so some food will be left over." },
  priceSeen: { ka: "ფასები ნანახია", en: "Prices seen on" },
  method: { ka: "მომზადება", en: "Method" },
  healthTitle: { ka: "რამდენად ჯანსაღია", en: "How healthy is it" },
  perServing: { ka: "ერთ ულუფაში", en: "Per serving" },
  estimate: { ka: "ეს სავარაუდო მონაცემებია და არა სამედიცინო რჩევა.", en: "These numbers are estimates, not medical advice." },
  why: { ka: "რატომ", en: "Why" },
  kcal: { ka: "კალორია", en: "Calories" },
  kcalUnit: { ka: "კკალ", en: "kcal" },
  protein: { ka: "ცილა", en: "Protein" },
  fat: { ka: "ცხიმი", en: "Fat" },
  saturated: { ka: "ნაჯერი ცხიმი", en: "Saturated fat" },
  sugar: { ka: "შაქარი", en: "Sugar" },
  salt: { ka: "მარილი", en: "Salt" },
  illustration: { ka: "ილუსტრაცია", en: "Illustration" },
  photoBy: { ka: "ფოტო", en: "Photo" },
  notFoundTitle: { ka: "ეს გვერდი ვერ ვიპოვეთ", en: "We could not find this page" },
  home: { ka: "მთავარი გვერდი", en: "Home page" },
} satisfies Record<string, Text>;

export type WordId = keyof typeof words;
export type Dictionary = Record<WordId, string>;

const inLang = (lang: Lang) =>
  Object.fromEntries(Object.entries(words).map(([id, text]) => [id, text[lang]])) as Dictionary;

const dictionaries: Record<Lang, Dictionary> = { ka: inLang("ka"), en: inLang("en") };

export const t = (lang: Lang): Dictionary => dictionaries[lang];
