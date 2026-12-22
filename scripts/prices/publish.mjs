/**
 * Puts the collected prices of the linked products on the site: `npm run prices:publish`.
 * Nothing is guessed. A product that was renamed, or whose price moved a lot, keeps its last price until someone checks it.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { mergePrices } from "./merge.mjs";

const at = (path) => new URL(`../../${path}`, import.meta.url);
const read = (path, fallback) => (existsSync(at(path)) ? JSON.parse(readFileSync(at(path), "utf8")) : fallback);

const links = read("src/data/real/links.json", []);
const collected = Object.fromEntries(["nabiji", "agrohub", "europroduct"].map((id) => [id, read(`data/collected/${id}.json`, null)]));
const { prices, warnings } = mergePrices(links, collected, read("src/data/real/prices.json", []));

writeFileSync(at("src/data/real/prices.json"), `[\n${prices.map((p) => `  ${JSON.stringify(p)}`).join(",\n")}\n]\n`);
warnings.forEach((warning) => console.log("CHECK", warning));
console.log(`${prices.length} of ${links.length} linked products have a price`);
