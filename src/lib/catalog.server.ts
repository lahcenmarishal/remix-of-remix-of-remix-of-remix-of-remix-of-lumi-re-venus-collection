import { getLocalProducts } from '@/data/local-catalog';
import { rowToProduct } from '@/lib/products';
import { cached } from '@/lib/server-cache';
import { publicClient } from '@/lib/public-client.server';
import type { Product } from '@/data/catalog';

export async function loadCatalogWithFallback(readDatabase: () => Promise<Product[]>): Promise<Product[]> {
  try {
    return await readDatabase();
  } catch {
    console.warn('Database catalog unavailable; using the local catalog.');
    return getLocalProducts();
  }
}

async function readActiveProducts(): Promise<Product[]> {
  const { data, error } = await publicClient()
    .from('products')
    .select('*')
    .eq('active', true)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });

  if (error) throw error;
  return data.map(rowToProduct);
}

export function getCatalogProducts(): Promise<Product[]> {
  return cached('active-products', 30_000, () => loadCatalogWithFallback(readActiveProducts));
}