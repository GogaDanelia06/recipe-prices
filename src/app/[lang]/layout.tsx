import "../globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { ShoppingListProvider } from "@/components/useShoppingList";
import { getRecipes } from "@/data";
import { t } from "@/i18n/dictionary";
import { isLang } from "@/i18n/lang";

const firago = localFont({
  variable: "--font",
  src: [
    { path: "../../fonts/firago-300-italic.woff2", weight: "300", style: "italic" },
    { path: "../../fonts/firago-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/firago-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/firago-700-normal.woff2", weight: "700", style: "normal" },
  ],
});

// Prices expire at midnight in Tbilisi, so pages are built on every visit.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const words = t(isLang(lang) ? lang : "ka");
  return {
    title: { default: `${words.brand}: ${words.siteAbout}`, template: `%s | ${words.brand}` },
    robots: { index: false, follow: false },
  };
}

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang: value } = await params;
  const lang = isLang(value) ? value : "ka";
  return (
    <html lang={lang} className={firago.variable}>
      <body>
        <ShoppingListProvider recipeIds={(await getRecipes()).map((r) => r.id)}>
          <Header lang={lang} />
          <main id="content">{children}</main>
        </ShoppingListProvider>
      </body>
    </html>
  );
}
