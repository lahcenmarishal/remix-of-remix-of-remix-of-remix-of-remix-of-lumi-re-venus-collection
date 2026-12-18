import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { setPhotos } from '@/data/set-editorial';
import { localProducts } from '@/data/local-catalog';

describe('Self-hosted product photos', () => {
  it('serves every set photo from public/images/sets', () => {
    for (const photo of setPhotos) {
      expect(photo.image.startsWith('/images/sets/')).toBe(true);
      expect(existsSync(join(process.cwd(), 'public', photo.image))).toBe(true);
    }
  });
  it('gives all 24 catalog products local images', () => {
    expect(localProducts.length).toBe(24);
    for (const p of localProducts) for (const img of p.images) expect(img.startsWith('/images/sets/')).toBe(true);
  });
});
