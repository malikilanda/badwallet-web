import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/role-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then(m => m.Login)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/client/dashboard/dashboard').then(m => m.Dashboard),
    canActivate: [roleGuard],
    data: { role: 'client' }
  },
  {
    path: 'transfer',
    loadComponent: () => import('./features/client/transfer/transfer').then(m => m.Transfer),
    canActivate: [roleGuard],
    data: { role: 'client' }
  },
  {
    path: 'bills',
    loadComponent: () => import('./features/client/bills/bills').then(m => m.Bills),
    canActivate: [roleGuard],
    data: { role: 'client' }
  },
  {
    path: 'transactions',
    loadComponent: () => import('./features/client/history/history').then(m => m.History),
    canActivate: [roleGuard],
    data: { role: 'client' }
  },
  {
    path: 'admin/wallets',
    loadComponent: () => import('./features/agent/wallet-list/wallet-list').then(m => m.WalletList),
    canActivate: [roleGuard],
    data: { role: 'agent' }
  },
  {
    path: 'admin/create',
    loadComponent: () => import('./features/agent/wallet-create/wallet-create').then(m => m.WalletCreate),
    canActivate: [roleGuard],
    data: { role: 'agent' }
  },
  {
    path: 'admin/search',
    loadComponent: () => import('./features/agent/wallet-search/wallet-search').then(m => m.WalletSearch),
    canActivate: [roleGuard],
    data: { role: 'agent' }
  },
  {
    path: 'admin/operations',
    loadComponent: () => import('./features/agent/deposit-withdraw/deposit-withdraw').then(m => m.DepositWithdraw),
    canActivate: [roleGuard],
    data: { role: 'agent' }
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];