/** Collects today's prices: `npm run prices`. One store failing leaves the others, and its own last list, untouched. */
import { mkdir, writeFile } from "node:fs/promises";
import { collectors } from "./stores.mjs";

const OUT = new URL("../../data/collected/", import.meta.url);
const MIN_ITEMS = 100;
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tbilisi" }).format(new Date());

await mkdir(OUT, { recursive: true });
const only = process.argv.slice(2);
const stores = Object.keys(collectors).filter((id) => !only.length || only.includes(id));

const results = await Promise.allSettled(stores.map(async (id) => {
  const items = await collectors[id]();
  if (items.length < MIN_ITEMS) throw new Error(`only ${items.length} products, so the page has probably changed`);
  await writeFile(new URL(`${id}.json`, OUT), JSON.stringify({ seenOn: today, items }, null, 1));
  return items.length;
}));

results.forEach((result, i) => console.log(stores[i], result.status === "fulfilled" ? `${result.value} products` : `FAILED: ${result.reason.message}`));
if (results.some((r) => r.status === "rejected")) process.exitCode = 1;
