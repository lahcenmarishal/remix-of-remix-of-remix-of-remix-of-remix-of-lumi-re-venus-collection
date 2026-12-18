import { createFileRoute } from '@tanstack/react-router';
import { listProducts } from '@/lib/products.functions';
import { InfoPage, metaFor } from '@/components/boutique/info-page';

export const Route = createFileRoute('/livraison')({
  head: () => metaFor('Livraison gratuite', 'Livraison gratuite partout au Maroc et paiement à la livraison chez Set & Shine.'),
  loader: () => listProducts(),
  component: () => <InfoPage products={Route.useLoaderData()} eyebrow="INFORMATIONS" title="Livraison gratuite" intro="Livraison offerte partout au Maroc, sans minimum d’achat.">
    <h2>Zones et frais</h2><p>Nous livrons gratuitement dans toutes les villes du Maroc : 0 DH de frais de livraison, quel que soit le montant de votre commande. Vous payez uniquement le prix de vos bijoux.</p>
    <h2>Confirmation</h2><p>Après votre commande, notre équipe vous contacte par téléphone ou WhatsApp pour confirmer l’adresse, le modèle et la disponibilité avant l’envoi.</p>
    <h2>Délais</h2><p>Le délai de livraison vous est communiqué lors de la confirmation de votre commande.</p>
    <h2>Paiement</h2><p>Vous payez en espèces à la réception de votre colis. Aucun paiement en ligne et aucune donnée bancaire ne sont demandés sur ce site.</p>
  </InfoPage>,
});
