/**
 * Reads the public price lists of each store. Only the name, price, barcode and link are kept:
 * photos and descriptions belong to the stores.
 * @typedef {{ sku: string, name: string, price: number, oldPrice?: number, barcode?: string, url: string }} Item
 */

const PAUSE_MS = 1500;
const MAX_PAGES = 60;
const HEADERS = { "User-Agent": "Mozilla/5.0 (compatible; price-collector/1.0)", "Accept-Language": "ka" };

const pause = () => new Promise((resolve) => setTimeout(resolve, PAUSE_MS));

async function get(url) {
  const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  const body = await response.text();
  await pause();
  return body;
}

export const tetri = (lari) => Math.round(Number(lari) * 100);
const clean = (name) => name.replace(/\s+/g, " ").trim();

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (html) => html.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) =>
  hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : ENTITIES[name] ?? all);

/** Keeps the old price only when it is a real discount. */
const item = ({ price, oldPrice, ...rest }) => ({ ...rest, price, ...(oldPrice > price && { oldPrice }) });

export function parseNabiji(html) {
  const data = html.match(/id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s);
  if (!data) throw new Error("2 Nabiji: the page has no product data");
  return JSON.parse(data[1]).props.pageProps.products
    .filter((p) => p.isInStock && p.stock.price > 0)
    .map((p) => {
      const discounted = p.stock.discountPrice > 0 ? p.stock.discountPrice : p.stock.price;
      return item({
        sku: p.productId, name: clean(p.title), price: tetri(discounted), oldPrice: tetri(p.stock.price),
        barcode: p.barCode, url: `https://2nabiji.ge/ge/product/${p.nameSlug}`,
      });
    });
}

export function parseAgrohub(json) {
  const data = JSON.parse(json);
  if (!data.success) throw new Error("Agrohub: the list was refused");
  return {
    more: data.hasNextPage,
    items: data.groupedProduct.flatMap((group) => group.products)
      .filter((p) => p.price > 0 && p.storageQuantity > 0)
      .map((p) => item({
        sku: String(p.id), name: clean(p.name), price: tetri(p.price), oldPrice: tetri(p.previousPrice ?? 0),
        barcode: p.barCode, url: "https://agrohub.ge/",
      })),
  };
}

export function parseEuroproduct(html) {
  const cards = html.split('js-product-item"').slice(1);
  return {
    more: html.includes('rel="next"'),
    items: cards.flatMap((card) => {
      const link = card.match(/product-name">\s*<a href="([^"]+\/([^"/]+))">(.*?)<\/a>/s);
      const block = card.match(/product-price">(.*?)<\/div>/s)?.[1] ?? "";
      const prices = [...block.matchAll(/(\d+),(\d\d)\s*₾/g)].map((m) => Number(m[1]) * 100 + Number(m[2]));
      return link && prices.length
        ? [item({ sku: link[2], name: clean(decode(link[3])), price: prices[0], oldPrice: prices[1] ?? 0, url: link[1] })]
        : [];
    }),
  };
}

const NABIJI_CATEGORIES = `bostneuli khili gakinuli-khili mtsvanili сitrusi-91 tsveni dzmari-65 shaqari marili-66 makaroni-67
  vermisheli-69 spageti lazania brinji-70 tsitsibura-71 lobio-72 ospi chia shvriis-phanteli-74 saсkhobi-sashualebebi phqvili-75
  kakao-сkhobisthvis maionezi-76 ketchupi-77 tghkemali-78 sousi-79 soio mdogvi-80 thaphli jemi-96 saneleblebi-90
  mzesumziris-zethi zeithunis-zethi сkheli-shokoladi thethri shavi tosti phunthusha lavashi orсkhobila-saphaneli
  shokoladis-phila-12 thkhileuli mitsis-thkhili chiri zethiskhili soko simindi tomatis-pasta-da-datcrili-pomidori
  bostneulis-marinadi thevzis-konservi pomidvris rdziani iveria sardeli shashkhi-82 kverсkhi qarkhnuli sulguni imeruli uсkhouri
  karaqi-52 skhva-rdzis-natsarmi arazhani-49 matsoni-50 khatco-95 iogurti-51 qathami-84 phile ghori saqoneli-105 pharshirebuli
  khorсeuli сomi kartofili-fre gaghkinuli-thevzi-da-zghvis-produqtebi zghvis-produqtebi-87 miwistxilis-karaqi`.split(/\s+/);
/** Dairy, bakery, fruit and vegetables, fresh meat, meat products, groceries, dry groceries, Asian, frozen. */
const AGROHUB_CATEGORIES = [180, 616, 92, 113, 126, 159, 277, 561, 340, 379, 396, 562, 422, 440];
/** Bread, fruit and vegetables, eggs and dairy, meat and fish, groceries, sweets, frozen. */
const EUROPRODUCT_CATEGORIES = [135, 151, 132, 152, 126, 145, 130];

async function pages(url, parse) {
  const items = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const { more, items: found } = parse(await get(url(page)));
    items.push(...found);
    if (!more) break;
  }
  return items;
}

async function each(categories, collect) {
  const bySku = new Map();
  for (const category of categories) {
    for (const found of await collect(category)) bySku.set(found.sku, found);
  }
  return [...bySku.values()];
}

/** @type {Record<string, () => Promise<Item[]>>} */
export const collectors = {
  nabiji: () => each(NABIJI_CATEGORIES, async (slug) => parseNabiji(await get(`https://2nabiji.ge/ge/category/${encodeURIComponent(slug)}`))),
  agrohub: () => each(AGROHUB_CATEGORIES, (id) => pages(
    (page) => `https://api.agrohub.ge/v1/Products/GetGroupedProducts?ShopId=1&ParentCategoryId=${id}&PageNumber=${page}&PageSize=50`, parseAgrohub)),
  europroduct: () => each(EUROPRODUCT_CATEGORIES, (id) => pages(
    (page) => `https://europroduct.ge/products${page > 1 ? `/page-${page}` : ""}?pcat_idIn=${id}`, parseEuroproduct)),
};
