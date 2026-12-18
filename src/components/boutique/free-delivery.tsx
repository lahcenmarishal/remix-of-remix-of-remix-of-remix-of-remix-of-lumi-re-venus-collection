import { Truck } from 'lucide-react';

/** Free delivery is offered on every order, everywhere in Morocco. */
export const FREE_DELIVERY_TEXT = 'Livraison gratuite partout au Maroc';

/** Highlighted free-delivery banner for the cart, checkout and product pages. */
export function FreeDeliveryBanner({ className = '' }: { className?: string }) {
  return <div className={`free-delivery-banner ${className}`} role="note">
    <span className="free-delivery-icon"><Truck aria-hidden="true"/></span>
    <div><strong>Livraison gratuite</strong><span>Partout au Maroc · 0 DH de frais · Paiement à la réception</span></div>
  </div>;
}

/** Summary line showing the delivery as free. */
export function FreeDeliveryLine() {
  return <div className="free-delivery-line"><span><Truck aria-hidden="true"/> Livraison</span><strong>Gratuite</strong></div>;
}
