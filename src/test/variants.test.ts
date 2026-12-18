import { describe, expect, it } from 'vitest';
import type { Product } from '@/data/catalog';
import { variantsOf, variantColorName } from '@/lib/variants';

const base: Product = { id: 'a', sku: 'A', name: 'A', category: 'Bagues', price: 99, salePrice: null, description: '', detail: '', material: '', cut: '', images: [], color: '', colorToken: 'noire', sizes: ['Unique'], available: true, active: true, label: '', featured: false, featuredOrder: 0, sortOrder: 0, variantGroup: '' };
const red = { ...base, id: 'rouge', colorToken: 'rouge', variantGroup: 'serpents', sortOrder: 18 };
const green = { ...base, id: 'vert', colorToken: 'vert', variantGroup: 'serpents', sortOrder: 19 };
const solo = { ...base, id: 'solo', sortOrder: 20 };

describe('Variantes de couleur', () => {
  it('propose les deux coloris sur la fiche, sans les coloris masqués', () => {
    expect(variantsOf(green, [solo, green, red]).map(p => p.id)).toEqual(['rouge', 'vert']);
    expect(variantsOf(red, [red, { ...green, active: false }]).map(p => p.id)).toEqual(['rouge']);
    expect(variantsOf(solo, [red, green, solo])).toEqual([solo]);
  });
  it('nomme les coloris', () => {
    expect([red, green, base].map(variantColorName)).toEqual(['Rouge', 'Vert', 'Noir']);
  });
});
