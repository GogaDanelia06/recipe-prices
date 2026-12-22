const range = (from: number, to: number) => String.fromCodePoint(...Array.from({ length: to - from + 1 }, (_, i) => from + i));

/** Latin, Georgian and the signs the site uses. After a change here, run `npm run fonts`. */
export const CHARSET = range(0x20, 0x7e) + range(0xa0, 0xff) + range(0x10d0, 0x10ff) + "–—‘’“”„…•₾€−≈×";
