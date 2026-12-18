import { boutique, type Product } from '@/data/catalog';
import { isSetProduct } from '@/lib/set-range';

export const CATALOG_SITE = 'https://setandshine.vercel.app';

const esc = (value: string) => value
  .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function absoluteImage(value: string): string | undefined {
  if (!value.trim()) return undefined;
  try {
    const url = new URL(value.trim(), `${CATALOG_SITE}/`);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

const mad = (value: number) => `${value.toFixed(2)} MAD`;
const tag = (name: string, value: string) => `      <g:${name}>${esc(value)}</g:${name}>`;
// Delivery is free everywhere in Morocco.
const freeShipping = `      <g:shipping><g:country>MA</g:country><g:service>Livraison gratuite</g:service><g:price>${mad(0)}</g:price></g:shipping>`;

function item(p: Product): string | undefined {
  if (!p.active || !isSetProduct(p) || !p.id || !p.name.trim() || !Number.isFinite(p.price) || p.price <= 0) return undefined;
  // The cover must match the product page; never silently promote a secondary photo.
  const cover = absoluteImage(p.images[0] ?? '');
  if (!cover) return undefined;
  const extraImages = p.images.slice(1).map(absoluteImage).filter((url): url is string => Boolean(url)).slice(0, 10);
  const description = [p.description, p.detail].filter(Boolean).join(' — ') || p.name;
  const validSale = p.salePrice != null && Number.isFinite(p.salePrice) && p.salePrice > 0 && p.salePrice < p.price;
  const lines = [
    tag('id', p.id), tag('title', p.name.slice(0, 150)),
    tag('description', description.slice(0, 9999)),
    tag('availability', p.available ? 'in stock' : 'out of stock'),
    tag('condition', 'new'), tag('price', mad(p.price)),
    ...(validSale && p.salePrice != null ? [tag('sale_price', mad(p.salePrice))] : []),
    ...(p.label ? [tag('custom_label_0', p.label)] : []),
    tag('link', `${CATALOG_SITE}/produit/${encodeURIComponent(p.id)}`),
    tag('image_link', cover), ...extraImages.map(url => tag('additional_image_link', url)),
    tag('brand', boutique.name), tag('mpn', p.sku || p.id), tag('product_type', p.category),
    ...(p.variantGroup ? [tag('item_group_id', p.variantGroup)] : []),
    ...(p.color ? [tag('color', p.color)] : []),
    ...(p.material ? [tag('material', p.material)] : []),
    tag('google_product_category', '188'),
    freeShipping,
  ];
  return `    <item>\n${lines.join('\n')}\n    </item>`;
}

export function generateMetaCatalog(products: readonly Product[]): string {
  const items = products.map(item).filter((value): value is string => value !== undefined);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${esc(boutique.name)}</title>
    <link>${CATALOG_SITE}</link>
    <description>Catalogue produits ${esc(boutique.name)}</description>
${items.join('\n')}
  </channel>
</rss>`;
}