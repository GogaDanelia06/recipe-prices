import { expect, it } from "vitest";
import { parseAgrohub, parseEuroproduct, parseNabiji } from "./stores.mjs";

it("reads 2 Nabiji's page data and skips what is out of stock", () => {
  const product = (isInStock: boolean, discountPrice: number) =>
    ({ productId: "x", title: " Rice  1kg ", barCode: "1", nameSlug: "rice", isInStock, stock: { price: 2.3, discountPrice } });
  const page = { props: { pageProps: { products: [product(true, 0), product(true, 1.99), product(false, 0)] } } };
  const base = { sku: "x", name: "Rice 1kg", barcode: "1", url: "https://2nabiji.ge/ge/product/rice" };
  expect(parseNabiji(`<script id="__NEXT_DATA__" type="application/json">${JSON.stringify(page)}</script>`))
    .toEqual([{ ...base, price: 230 }, { ...base, price: 199, oldPrice: 230 }]);
});

it("reads Agrohub's list", () => {
  const products = [{ id: 7, name: "Rice", price: 3.5, previousPrice: 4, storageQuantity: 2, barCode: "1" }, { id: 8, name: "Oats", price: 2, storageQuantity: 0 }];
  expect(parseAgrohub(JSON.stringify({ success: true, hasNextPage: true, groupedProduct: [{ products }] })))
    .toEqual({ more: true, items: [{ sku: "7", name: "Rice", price: 350, oldPrice: 400, barcode: "1", url: "https://agrohub.ge/" }] });
});

it("reads Europroduct's cards", () => {
  const card = `<div class="js-product-item"><p class="product-name"> <a href="https://e.ge/products/A1">Butter &amp; salt</a></p><div class="product-price">3,10 ₾ <s>8,00 ₾</s></div>`;
  expect(parseEuroproduct(card)).toEqual({ more: false, items: [{ sku: "A1", name: "Butter & salt", price: 310, oldPrice: 800, url: "https://e.ge/products/A1" }] });
});
