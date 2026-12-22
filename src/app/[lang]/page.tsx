import { t } from "@/i18n/dictionary";
import { langFrom } from "@/i18n/lang";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = await langFrom(params);
  return <h1>{t(lang).siteAbout}</h1>;
}
