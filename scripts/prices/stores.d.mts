export interface Item { sku: string; name: string; price: number; oldPrice?: number; barcode?: string; url: string }
export function parseNabiji(html: string): Item[];
export function parseAgrohub(json: string): { more: boolean; items: Item[] };
export function parseEuroproduct(html: string): { more: boolean; items: Item[] };
