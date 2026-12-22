import Image from "next/image";
import type { Lang, Recipe } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import { Bowl } from "./illustration/Bowl";
import styles from "./RecipeImage.module.css";

/** The dish photo with its credit, or a drawn bowl until there is one. */
export function RecipeImage({ recipe, lang, credit = false, sizes = "(max-width: 760px) 100vw, 50vw" }: { recipe: Recipe; lang: Lang; credit?: boolean; sizes?: string }) {
  const words = t(lang);
  if (!recipe.photo) {
    return (
      <div className={styles.frame} role="img" aria-label={`${words.illustration}: ${recipe.name[lang]}`}>
        <Bowl className={styles.bowl} ingredientIds={recipe.ingredients.map((i) => i.ingredientId)} />
      </div>
    );
  }
  const { src, author, license, licenseUrl, url } = recipe.photo;
  return (
    <figure className={styles.frame}>
      <Image src={src} alt={recipe.name[lang]} fill sizes={sizes} />
      {credit && <figcaption>{words.photoBy}: <a href={url}>{author}</a>, <a href={licenseUrl}>{license}</a>, {words.cropped}</figcaption>}
    </figure>
  );
}
