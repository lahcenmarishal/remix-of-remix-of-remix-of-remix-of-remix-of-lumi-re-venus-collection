import { describe, expect, it } from 'vitest';
import { openOrders, orderStatuses } from '@/lib/order-status';

describe('statuts de commande admin', () => {
  it('propose uniquement en attente, confirmée et annulée (pas livrée)', () => {
    expect(Object.keys(orderStatuses)).toEqual(['pending', 'confirmed', 'cancelled']);
  });
  it('masque les commandes confirmées et annulées de la liste et du compteur', () => {
    const orders = [{ id: 'a', status: 'pending' }, { id: 'b', status: 'confirmed' }, { id: 'c', status: 'cancelled' }, { id: 'd', status: 'pending' }];
    expect(openOrders(orders).map(o => o.id)).toEqual(['a', 'd']);
  });
});
