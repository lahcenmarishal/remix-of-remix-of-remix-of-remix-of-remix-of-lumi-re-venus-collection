import { describe, expect, it } from 'vitest';
import { buildDeliveryCsv, parcelPrice, orderQuantity } from '@/lib/delivery-csv';

const order = (city: string, total = 178) => ({ customer_name: 'Sara Alami', phone: '0612345678', city, address: '12 rue X', total, items: [{ name: 'Ensemble A', quantity: 2 }, { name: 'Ensemble B', quantity: 1 }] });

describe('Export CSV livraison', () => {
  it('livraison gratuite : le prix colis est le total de la commande, partout', () => {
    expect(parcelPrice(order('Agadir'))).toBe(178);
    expect(parcelPrice(order('Casablanca'))).toBe(178);
    expect(parcelPrice(order('الدار البيضاء', 119))).toBe(119);
  });
  it('compte tous les produits de la commande', () => { expect(orderQuantity(order('Agadir'))).toBe(3); });
  it('remplit destinataire, téléphone, ville, quantité, produits, adresse et prix', () => {
    const [head = '', row = ''] = buildDeliveryCsv([order('Agadir')]).split('\r\n');
    expect(head.startsWith('Destinataire,Téléphone,Ville,Quantité,Produit,Adresse,Commentaire,Prix,')).toBe(true);
    expect(row.startsWith('Sara Alami,0612345678,Agadir,3,Ensemble A x2 + Ensemble B,12 rue X,,178,')).toBe(true);
  });
  it('active seulement Ouverture du colis et Essayage du produit', () => {
    const [head = '', row = ''] = buildDeliveryCsv([order('Agadir')]).split('\r\n');
    const h = head.split(','), r = row.split(',');
    const val = (name: string) => r[h.indexOf(name)];
    expect(val('Ouverture du colis')).toBe('Oui');
    expect(val('Essayage du produit')).toBe('Oui');
    expect(val('Fragile')).toBe('Non');
    expect(val('Échange')).toBe('Non');
    expect(val('Remboursement')).toBe('Non');
  });
});
