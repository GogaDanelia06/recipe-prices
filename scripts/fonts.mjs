/** Cuts FiraGO down to the letters in src/fonts/charset.ts, because the full files hold a dozen alphabets. */
import { readFile, writeFile } from "node:fs/promises";
import subsetFont from "subset-font";
import { CHARSET } from "../src/fonts/charset.ts";

for (const style of ["300-italic", "400-normal", "500-normal", "700-normal"]) {
  const full = await readFile(`node_modules/@fontsource/firago/files/firago-latin-${style}.woff2`);
  const small = await subsetFont(full, CHARSET, { targetFormat: "woff2" });
  await writeFile(`src/fonts/firago-${style}.woff2`, small);
  console.log(style, `${Math.round(full.length / 1024)} KB -> ${Math.round(small.length / 1024)} KB`);
}
