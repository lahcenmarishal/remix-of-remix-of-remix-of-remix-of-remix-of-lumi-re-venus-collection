// Export CSV des commandes pour l'import chez la société de livraison.
// Livraison gratuite pour la cliente : le prix colis à encaisser est le total de la commande, sans frais ajoutés.

type CsvItem = { name: string; quantity: number };
export type CsvOrder = { customer_name: string; phone: string; city: string; address: string; total: number | string; items: unknown };

const itemsOf = (o: CsvOrder) => (Array.isArray(o.items) ? (o.items as CsvItem[]) : []);
export const orderQuantity = (o: CsvOrder) => itemsOf(o).reduce((a, i) => a + (Number(i.quantity) || 0), 0);
export const orderNature = (o: CsvOrder) => itemsOf(o).map(i => (Number(i.quantity) > 1 ? `${i.name} x${i.quantity}` : i.name)).join(' + ');
export const parcelPrice = (o: CsvOrder) => Math.round(Number(o.total) * 100) / 100;

// Options du colis chez la société de livraison : seules l'ouverture du colis et l'essayage sont activés.
export const parcelOptions = [
  ['Fragile', false],
  ['Échange', false],
  ['Ouverture du colis', true],
  ['Essayage du produit', true],
  ['Remboursement', false],
] as const;
const optionValue = (on: boolean) => (on ? 'Oui' : 'Non');

export const deliveryCsvHeaders = ['Destinataire', 'Téléphone', 'Ville', 'Quantité', 'Produit', 'Adresse', 'Commentaire', 'Prix', ...parcelOptions.map(([name]) => name)];

const cell = (v: string | number) => {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  return /[",;\n]/.test(s) || s !== s.trim() ? `"${s.replace(/"/g, '""')}"` : s;
};

export function buildDeliveryCsv(orders: CsvOrder[]) {
  const rows = orders.map(o => [o.customer_name, o.phone, o.city, orderQuantity(o), orderNature(o), o.address, '', parcelPrice(o), ...parcelOptions.map(([, on]) => optionValue(on))]);
  return [deliveryCsvHeaders, ...rows].map(r => r.map(cell).join(',')).join('\r\n');
}
