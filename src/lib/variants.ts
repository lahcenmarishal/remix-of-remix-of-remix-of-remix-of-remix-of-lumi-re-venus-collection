import type { Product } from '@/data/catalog';

const colorNames: Record<string, string> = { rouge: 'Rouge', vert: 'Vert', noire: 'Noir', turquoise: 'Turquoise', magenta: 'Magenta' };

/** Short color name shown on swatches (e.g. "Rouge"). */
export const variantColorName = (p: Product) => colorNames[p.colorToken] ?? p.color;

/** Active color variants of a product (itself included), in display order. */
export function variantsOf(product: Product, products: readonly Product[]): Product[] {
  if (!product.variantGroup) return [product];
  const list = products.filter(p => p.active && p.variantGroup === product.variantGroup);
  if (!list.some(p => p.id === product.id)) list.push(product);
  return list.sort((a, b) => a.sortOrder - b.sortOrder);
}
