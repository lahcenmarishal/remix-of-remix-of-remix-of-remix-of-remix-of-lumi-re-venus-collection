import type { Product } from '@/data/catalog';

export type SetKind = 'bagues' | 'bracelets';
export function setKind(text: string): SetKind | undefined {
  if (/bagues?|rings?/i.test(text)) return 'bagues';
  if (/bracelets?|bangles?/i.test(text)) return 'bracelets';
  return undefined;
}
export function isSetProduct(product: Pick<Product, 'name' | 'category'>) {
  return Boolean(setKind(`${product.category} ${product.name}`)) && /ensembles?|sets?|lots?|packs?/i.test(`${product.category} ${product.name}`);
}