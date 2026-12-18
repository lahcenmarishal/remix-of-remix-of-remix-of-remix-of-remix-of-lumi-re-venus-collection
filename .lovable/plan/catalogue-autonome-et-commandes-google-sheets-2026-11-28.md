# Catalogue autonome et commandes Google Sheets

## À construire
- Remplacer les lectures publiques de produits par les 24 ensembles locaux, avec prix fixe de 99 DH, étiquette « Liquidation » et livraison gratuite.
- Alimenter les pages produit et le flux Meta depuis ce même catalogue local, avec des liens de production et des prix MAD cohérents.
- Conserver le formulaire de commande et sa confirmation habituelle, mais valider les articles et le total côté serveur puis envoyer la commande au webhook Google Sheets fourni.
- Retirer les lectures publiques de contenu du backend qui empêchent l’accueil et les pages publiques de fonctionner sans lui, sans inventer d’avis clients.

## Vérifications
- Ajouter des tests pour les 24 produits, le prix exact de 99 DH, l’étiquette de liquidation, les variantes, le flux Meta et le calcul/payload des commandes.
- Vérifier les pages publiques, les montants et l’écran de confirmation sans créer de fausse commande dans le véritable tableau.

## Détail technique
- La boutique publique, les fiches et le flux Meta utiliseront une seule source locale. Le serveur enverra les commandes après validation à `https://script.google.com/macros/s/AKfycbz4X7mGTM8YTJ2B0EcWOEm-diP5dXRMq79fQVXFiq4pfIIo9mujqeLbvTKzmdvsaiBb/exec`.
- Le panneau d’administration existant n’est pas migré : il gère encore les produits et commandes de l’ancienne base, et le webhook fourni ne permet qu’un ajout au tableau.
