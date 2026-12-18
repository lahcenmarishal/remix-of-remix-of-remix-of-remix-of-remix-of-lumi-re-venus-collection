import { getLocalProducts } from '@/data/local-catalog';

export async function listProducts() {
  return getLocalProducts();
}
