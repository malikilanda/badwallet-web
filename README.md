# BadWallet Web Dashboard

Application Angular 21 — Single Page Application (SPA) pour la gestion de portefeuilles électroniques.

## Technologies

- Angular 21 (Standalone Components)
- RxJS + Signals
- Reactive Forms
- HttpClient

## Prérequis

- Node.js 18+
- Angular CLI 21+
- badwallet-api (port 8080)
- payment-service (port 8081)

## Installation

```bash
npm install
ng serve
```

L'application sera disponible sur `http://localhost:4200`

## Fonctionnalités

### Espace Client
- Dashboard avec solde en temps réel
- Transfert d'argent avec validation
- Consultation et paiement des factures
- Historique des transactions

### Espace Agent
- Listing paginé des portefeuilles
- Création de portefeuille
- Recherche par numéro de téléphone
- Dépôt et retrait

## Architecture