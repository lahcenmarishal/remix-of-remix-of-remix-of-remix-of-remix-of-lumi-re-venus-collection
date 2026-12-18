import { describe, expect, it, vi } from 'vitest';
import { localProducts } from '@/data/local-catalog';
import { buildOrderPayload, orderSubmissionSchema } from '@/lib/order-payload';
import { attemptOrderWrites } from '@/lib/order-destinations';

const product = localProducts.find(item => item.active);
if (!product) throw new Error('Le catalogue local doit contenir au moins un produit actif.');

describe('Envoi de commande à Google Sheets', () => {
  it('calcule le total à partir du prix réel du catalogue et prépare les colonnes attendues', () => {
    const data = orderSubmissionSchema.parse({
      customerName: 'Nadia Test', phone: '0612345678', city: 'Rabat', address: 'Rue des Fleurs 12',
      items: [{ productId: product.id, size: 'Unique', quantity: 2, price: 1 }],
    });
    const submission = buildOrderPayload(data, localProducts, '0123456789abcdef', '2026-11-28T20:00:00.000Z');

    expect(submission.total).toBe(product.price * 2);
    expect(submission.reference).toBe('01234567');
    expect(submission.payload).toEqual({
      created_at: '2026-11-28T20:00:00.000Z',
      order_id: '0123456789abcdef',
      customer_name: 'Nadia Test',
      customer_phone: '0612345678',
      customer_city: 'Rabat',
      customer_address: 'Rue des Fleurs 12',
      items_summary: `${product.name} × 2`,
      total_items: 2,
      total_price: product.price * 2,
    });
    expect(submission.databaseOrder).toEqual({
      id: '0123456789abcdef',
      customer_name: 'Nadia Test',
      phone: '0612345678',
      city: 'Rabat',
      address: 'Rue des Fleurs 12',
      items: [{ product_id: product.id, name: product.name, size: 'Unique', quantity: 2, unit_price: product.price }],
      total: product.price * 2,
      status: 'pending',
      created_at: '2026-11-28T20:00:00.000Z',
    });
  });

  it('refuse les identifiants qui ne font pas partie du catalogue local', () => {
    const data = orderSubmissionSchema.parse({
      customerName: 'Nadia Test', phone: '0612345678', city: 'Rabat', address: 'Rue des Fleurs 12',
      items: [{ productId: 'produit-inconnu', size: 'Unique', quantity: 1 }],
    });

    expect(() => buildOrderPayload(data, localProducts, '0123456789abcdef', '2026-11-28T20:00:00.000Z')).toThrow('Ce modèle ou cette taille n’est pas disponible.');
  });
});

describe('Enregistrement des commandes dans les deux destinations', () => {
  it('tente Google Sheets et la base de données', async () => {
    const writeToSheets = vi.fn().mockResolvedValue(undefined);
    const writeToDatabase = vi.fn().mockResolvedValue(undefined);

    await expect(attemptOrderWrites(writeToSheets, writeToDatabase)).resolves.toEqual({
      sheetsSaved: true,
      databaseSaved: true,
    });
    expect(writeToSheets).toHaveBeenCalledOnce();
    expect(writeToDatabase).toHaveBeenCalledOnce();
  });

  it('accepte la commande si une seule destination fonctionne', async () => {
    const writeToSheets = vi.fn().mockRejectedValue(new Error('Sheets indisponible'));
    const writeToDatabase = vi.fn().mockResolvedValue(undefined);

    await expect(attemptOrderWrites(writeToSheets, writeToDatabase)).resolves.toEqual({
      sheetsSaved: false,
      databaseSaved: true,
    });
    expect(writeToSheets).toHaveBeenCalledOnce();
    expect(writeToDatabase).toHaveBeenCalledOnce();
  });

  it('refuse la commande uniquement si les deux destinations échouent', async () => {
    const writeToSheets = vi.fn().mockRejectedValue(new Error('Sheets indisponible'));
    const writeToDatabase = vi.fn().mockRejectedValue(new Error('Base indisponible'));

    await expect(attemptOrderWrites(writeToSheets, writeToDatabase)).rejects.toThrow('Impossible d’enregistrer la demande de commande.');
  });
});