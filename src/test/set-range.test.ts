import { describe, expect, it } from 'vitest';
import { isSetProduct } from '@/lib/set-range';

describe('Gamme limitée aux ensembles', () => {
  it('présente les ensembles de bagues, pas les bagues seules', () => {
    expect(isSetProduct({ name: 'Ensemble de bagues', category: 'Bagues' })).toBe(true);
    expect(isSetProduct({ name: 'Bague papillon', category: 'Bagues' })).toBe(false);
  });
  it('présente les ensembles de bracelets, pas les bracelets seuls', () => {
    expect(isSetProduct({ name: 'Lot de bracelets', category: 'Bracelets' })).toBe(true);
    expect(isSetProduct({ name: 'Bracelet fin', category: 'Bracelets' })).toBe(false);
  });
  it('exclut les colliers et boucles, même vendus en ensemble', () => {
    expect(isSetProduct({ name: 'Ensemble de colliers', category: 'Colliers' })).toBe(false);
    expect(isSetProduct({ name: 'Ensemble de boucles', category: 'Boucles d’oreilles' })).toBe(false);
  });
});