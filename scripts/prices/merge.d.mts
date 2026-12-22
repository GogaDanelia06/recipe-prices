export interface Price { store: string; sku: string; price: number; oldPrice?: number; seenOn: string; url: string }
export function mergePrices(links: object[], collected: Record<string, object | null>, previous: Price[]): { prices: Price[]; warnings: string[] };
