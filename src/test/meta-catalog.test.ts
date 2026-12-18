import { describe, expect, it } from 'vitest';
import { generateMetaCatalog } from '@/lib/meta-catalog';
import { localProducts } from '@/data/local-catalog';
import type { Product } from '@/data/catalog';

const product: Product = {
  id: 'ensemble-bagues-papillons', sku: 'BG-001', name: 'Ensemble de bagues — Papillons & lumière',
  category: 'Bagues', price: 99, salePrice: null, description: '<Alliage> & éclat', detail: 'À conserver au sec.',
  material: 'Alliage', cut: '', color: 'Doré', colorToken: 'noire',
  images: ['/images/sets/bagues.webp'], sizes: ['Unique'], available: true, active: true,
  label: 'Liquidation', featured: true, featuredOrder: 1, sortOrder: 1, variantGroup: '',
};
function parse(products: Product[]) {
  const doc = new DOMParser().parseFromString(generateMetaCatalog(products), 'application/xml');
  expect(doc.querySelector('parsererror')).toBeNull();
  return doc;
}
function field(doc: Document, name: string) {
  return doc.getElementsByTagNameNS('http://base.google.com/ns/1.0', name)[0]?.textContent;
}
describe('Flux Meta', () => {
  it('inclut les champs requis avec identifiant stable, prix réel MAD et marque', () => {
    const doc = parse([product]);
    expect(field(doc, 'id')).toBe('ensemble-bagues-papillons');
    expect(field(doc, 'title')).toBe(product.name);
    expect(field(doc, 'description')).toBe('<Alliage> & éclat — À conserver au sec.');
    expect(field(doc, 'availability')).toBe('in stock');
    expect(field(doc, 'condition')).toBe('new');
    expect(field(doc, 'price')).toBe('99.00 MAD');
    expect(field(doc, 'brand')).toBe('Set & Shine');
    expect(field(doc, 'custom_label_0')).toBe('Liquidation');
  });
  it('publie les vingt-quatre produits locaux à leur prix réel, sans étiquette de liquidation', () => {
    const doc = parse(localProducts);
    const items = Array.from(doc.getElementsByTagName('item'));
    expect(items).toHaveLength(24);
    const prices = new Map(localProducts.map(product => [product.id, product.price]));
    for (const item of items) {
      const id = item.getElementsByTagNameNS('http://base.google.com/ns/1.0', 'id')[0]?.textContent ?? '';
      expect(item.getElementsByTagNameNS('http://base.google.com/ns/1.0', 'price')[0]?.textContent).toBe(`${prices.get(id)?.toFixed(2)} MAD`);
      expect(item.getElementsByTagNameNS('http://base.google.com/ns/1.0', 'custom_label_0')).toHaveLength(0);
    }
  });
  it('annonce la livraison gratuite au Maroc', () => {
    const doc = parse([product]);
    const shipping = doc.getElementsByTagNameNS('http://base.google.com/ns/1.0', 'shipping')[0];
    expect(shipping?.getElementsByTagNameNS('http://base.google.com/ns/1.0', 'country')[0]?.textContent).toBe('MA');
    expect(shipping?.getElementsByTagNameNS('http://base.google.com/ns/1.0', 'price')[0]?.textContent).toBe('0.00 MAD');
  });
  it('utilise des liens absolus du domaine de production', () => {
    const doc = parse([product]);
    expect(field(doc, 'link')).toBe('https://setandshine.vercel.app/produit/ensemble-bagues-papillons');
    expect(field(doc, 'image_link')).toBe('https://setandshine.vercel.app/images/sets/bagues.webp');
    expect(doc.querySelector('channel > link')?.textContent).toBe('https://setandshine.vercel.app');
  });
  it('reflète un prix modifié et une promotion depuis le catalogue', () => {
    const doc = parse([{ ...product, price: 89, salePrice: 79 }]);
    expect(field(doc, 'price')).toBe('89.00 MAD');
    expect(field(doc, 'sale_price')).toBe('79.00 MAD');
  });
  it('conserve les produits en rupture avec leur disponibilité réelle', () => {
    expect(field(parse([{ ...product, available: false }]), 'availability')).toBe('out of stock');
  });
  it('regroupe les variantes de couleur sous un même item_group_id', () => {
    const doc = parse([{ ...product, variantGroup: 'bagues-serpents-coeur', color: 'Doré et rouge' }]);
    expect(field(doc, 'item_group_id')).toBe('bagues-serpents-coeur');
    expect(field(doc, 'color')).toBe('Doré et rouge');
    expect(field(parse([product]), 'item_group_id')).toBeUndefined();
  });
  it('exclut les produits désactivés, hors gamme, sans couverture ou sans prix valide', () => {
    for (const invalid of [
      { active: false }, { name: 'Collier', category: 'Colliers' }, { images: [] },
      { images: ['javascript:alert(1)'] }, { price: 0 }, { price: Number.NaN },
    ]) expect(parse([{ ...product, ...invalid }]).getElementsByTagName('item')).toHaveLength(0);
  });
});