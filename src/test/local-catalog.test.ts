import { describe, expect, it } from 'vitest';
import { localProducts } from '@/data/local-catalog';

describe('Catalogue local autonome', () => {
  it('affiche les 24 produits avec leur prix individuel, sans étiquette Liquidation', () => {
    expect(localProducts).toHaveLength(24);
    expect(localProducts.every(product => product.active && product.salePrice === null)).toBe(true);
    expect(localProducts.some(product => product.label === 'Liquidation')).toBe(false);
    expect(new Set(localProducts.map(product => product.price))).toEqual(new Set([79, 89, 99]));
  });

  it('conserve le prix de chaque ensemble', () => {
    const price = (id: string) => localProducts.find(product => product.id === id)?.price;
    expect(price('ensemble-bracelets-graves')).toBe(89);
    expect(price('ensemble-bagues-geometriques')).toBe(79);
    expect(price('ensemble-bagues-serpents-rouge')).toBe(99);
    expect(price('ensemble-bagues-gemmes-vert')).toBe(89);
  });

  it('conserve les deux paires de variantes de couleur', () => {
    expect(localProducts.filter(product => product.variantGroup === 'bagues-serpents-coeur').map(product => product.colorToken).sort()).toEqual(['rouge', 'vert']);
    expect(localProducts.filter(product => product.variantGroup === 'bagues-gemmes-baguettes').map(product => product.colorToken).sort()).toEqual(['noire', 'vert']);
  });
});
