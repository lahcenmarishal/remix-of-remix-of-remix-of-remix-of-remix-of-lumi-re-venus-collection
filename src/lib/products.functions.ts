import { createServerFn } from '@tanstack/react-start';
import { getCatalogProducts } from './catalog.server';

export const listProducts = createServerFn({ method: 'GET' })
  .handler(async () => getCatalogProducts());
