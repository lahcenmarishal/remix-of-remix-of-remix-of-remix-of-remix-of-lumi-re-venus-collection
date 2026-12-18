import { describe, expect, it } from 'vitest';
import { localProducts } from '@/data/local-catalog';

describe('Catalogue local autonome', () => {
  it('affiche les 24 produits à 99 DH avec une étiquette Liquidation', () => {
    expect(localProducts).toHaveLength(24);
    expect(localProducts.every(product => product.active && product.price === 99 && product.salePrice === null && product.label === 'Liquidation')).toBe(true);
  });

  it('conserve les deux paires de variantes de couleur', () => {
    expect(localProducts.filter(product => product.variantGroup === 'bagues-serpents-coeur').map(product => product.colorToken).sort()).toEqual(['rouge', 'vert']);
    expect(localProducts.filter(product => product.variantGroup === 'bagues-gemmes-baguettes').map(product => product.colorToken).sort()).toEqual(['noire', 'vert']);
  });
});