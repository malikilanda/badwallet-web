# Rapport Technique — BadWallet Web Dashboard

## Architecture Choisie

Application Angular 21 en **Standalone Components** organisée en trois couches :

- **Core** : Services centralisés (`WalletApiService`, `BillingApiService`, `BalanceStore`), Guards (`roleGuard`) et Interceptors (`errorInterceptor`)
- **Features** : Composants métier isolés par fonctionnalité (`agent/`, `client/`, `login/`)
- **Shared** : Composants réutilisables (`Navbar`) et Pipes personnalisés (`XofPipe`)

## Choix Techniques

| Technologie | Justification |
|-------------|--------------|
| Angular 21 Standalone | Pas de NgModule, plus léger et modulaire |
| Signals | Mise à jour du solde en temps réel sans rechargement |
| Reactive Forms | Validation complexe (format téléphone, montant minimum) |
| HttpClient + Interceptor | Gestion globale des erreurs HTTP |
| RoleGuard | Protection des routes par rôle (client/agent) |
| XofPipe | Formatage devise XOF adapté au marché sénégalais |

## State Management

Le solde est géré via un `Signal` dans `BalanceStore`. Après chaque opération (transfert, paiement), `balanceStore.refresh()` est appelé pour mettre à jour automatiquement le solde dans la navbar sans rechargement de page.

## Difficultés Rencontrées

- **Zone.js** : Angular 21 est en mode zoneless par défaut, nécessitant un import manuel de `zone.js`
- **CORS** : Configuration nécessaire côté Spring Boot pour autoriser les requêtes depuis `localhost:4200`
- **Nommage Angular 21** : Les classes de composants ne portent plus le suffixe `Component`, nécessitant une adaptation du routing

## Fonctionnalités Implémentées

✅ Espace Agent : listing paginé, création, recherche, dépôt/retrait  
✅ Espace Client : dashboard temps réel, transfert, factures, historique  
✅ Pipe XOF, Guards, Interceptors, Reactive Forms avec validation