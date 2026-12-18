// Statuts qu'un administrateur peut choisir pour une commande.
export const orderStatuses = { pending: 'En attente', confirmed: 'Confirmée', cancelled: 'Annulée' } as const;
export type OrderStatus = keyof typeof orderStatuses;

// Seules les commandes en attente restent visibles et comptées comme nouvelles ;
// toute commande traitée (confirmée, annulée ou ancien statut) disparaît de la liste.
export const isOpenOrder = (o: { status: string }) => o.status === 'pending';
export const openOrders = <T extends { status: string }>(orders: T[]) => orders.filter(isOpenOrder);
// Historique : commandes traitées, consultables et remises en attente si besoin.
export const closedOrders = <T extends { status: string }>(orders: T[]) => orders.filter(o => !isOpenOrder(o));
