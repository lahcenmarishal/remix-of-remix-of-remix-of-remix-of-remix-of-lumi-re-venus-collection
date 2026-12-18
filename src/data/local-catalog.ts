import { setProductRows } from '@/data/set-products';
import { sizes, type Product, type Size } from '@/data/catalog';

const knownSizes = new Set<string>(sizes);

/** Fixed public catalog for the autonomous storefront. */
export const localProducts: Product[] = setProductRows.map(row => ({
  id: row.id,
  sku: row.sku,
  name: row.name,
  category: row.category,
  price: row.price,
  salePrice: null,
  description: row.description,
  detail: row.detail,
  material: row.material,
  cut: row.cut,
  images: row.images,
  color: row.color,
  colorToken: row.color_token,
  sizes: row.sizes.filter((size): size is Size => knownSizes.has(size)),
  available: row.available,
  active: true,
  label: row.label,
  featured: row.featured,
  featuredOrder: row.featured_order,
  sortOrder: row.sort_order,
  variantGroup: row.variant_group,
}));

export function getLocalProducts(): Product[] {
  return localProducts;
}