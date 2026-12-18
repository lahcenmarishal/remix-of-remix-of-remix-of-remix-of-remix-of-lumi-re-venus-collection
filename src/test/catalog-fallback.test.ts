import { describe, expect, it, vi } from 'vitest';
import { getLocalProducts } from '@/data/local-catalog';
import { loadCatalogWithFallback } from '@/lib/catalog.server';

describe('Catalogue partagé base-en-premier', () => {
  it('utilise les produits lus dans la base quand la lecture réussit', async () => {
    const databaseProducts = getLocalProducts().slice(0, 1);
    await expect(loadCatalogWithFallback(async () => databaseProducts)).resolves.toEqual(databaseProducts);
  });

  it('reprend le catalogue local lorsque la base est indisponible', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    await expect(loadCatalogWithFallback(async () => { throw new Error('indisponible'); })).resolves.toEqual(getLocalProducts());
    expect(warning).toHaveBeenCalledOnce();
    warning.mockRestore();
  });
});