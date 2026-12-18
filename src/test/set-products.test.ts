import { describe, expect, it } from 'vitest';
import { setProductRows } from '@/data/set-products';
import { setPhotos } from '@/data/set-editorial';
import { isSetProduct } from '@/lib/set-range';

describe('Import des ensembles photographiés', () => {
  it('enregistre les vingt-quatre ensembles et leurs photos sans doublons', () => {
    expect(setProductRows).toHaveLength(24);
    expect(new Set(setProductRows.map(p => p.id)).size).toBe(24);
    expect(new Set(setProductRows.map(p => p.sku)).size).toBe(24);
    expect(setProductRows.map(p => p.images[0])).toEqual(setPhotos.map(p => p.image));
  });
  it('respecte les prix autorisés de 79 à 99 DH', () => {
    for (const p of setProductRows) {
      expect(p.price).toBeGreaterThanOrEqual(79);
      expect(p.price).toBeLessThanOrEqual(99);
    }
  });
  it('contient uniquement des ensembles de bagues et de bracelets', () => {
    expect(setProductRows.every(isSetProduct)).toBe(true);
    expect(setProductRows.filter(p => p.category === 'Bagues')).toHaveLength(14);
    expect(setProductRows.filter(p => p.category === 'Bracelets')).toHaveLength(10);
  });
  it('indique la matière Alliage et le conseil d’entretien pour chaque ensemble', () => {
    for (const p of setProductRows) {
      expect(p.material).toBe('Alliage');
      expect(p.detail).toContain('évitez tout contact avec l’eau, le parfum et l’humidité');
    }
  });
  it('relie les serpents rouge/vert et les gemmes vert/noir comme variantes de couleur au même prix', () => {
    const group = (g: string) => setProductRows.filter(p => p.variant_group === g);
    const snakes = group('bagues-serpents-coeur');
    const gems = group('bagues-gemmes-baguettes');
    expect(snakes.map(p => p.color_token).sort()).toEqual(['rouge', 'vert']);
    expect(gems.map(p => p.color_token).sort()).toEqual(['noire', 'vert']);
    for (const g of [snakes, gems]) expect(new Set(g.map(p => p.price)).size).toBe(1);
    expect(setProductRows.filter(p => p.variant_group).length).toBe(4);
  });
});
