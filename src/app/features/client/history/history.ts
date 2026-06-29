import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BalanceStore } from '../../../core/services/balance-store';
import { WalletApiService, Transaction } from '../../../core/services/wallet-api';
import { XofPipe } from '../../../shared/pipes/xof-pipe';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule, XofPipe, Navbar],
  templateUrl: './history.html',
  styleUrl: './history.scss'
})
export class History implements OnInit {
  balanceStore = inject(BalanceStore);
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  filtreType = '';
  loading = false;
  error = '';

  constructor(private walletApi: WalletApiService) {}

  ngOnInit() {
    this.loadTransactions();
  }

  loadTransactions() {
    const phone = this.balanceStore.phone();
    if (!phone) return;
    this.loading = true;
    this.walletApi.getTransactions(phone).subscribe({
      next: (transactions) => {
        this.transactions = transactions;
        this.filteredTransactions = transactions;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Erreur lors du chargement';
        this.loading = false;
      }
    });
  }

  filterTransactions() {
    if (!this.filtreType) {
      this.filteredTransactions = this.transactions;
    } else {
      this.filteredTransactions = this.transactions.filter(t => t.type === this.filtreType);
    }
  }

  getTypeClass(type: string): string {
    switch(type) {
      case 'DEPOSIT': return 'badge-success';
      case 'WITHDRAW': return 'badge-danger';
      case 'TRANSFER': return 'badge-warning';
      case 'PAYMENT': return 'badge-info';
      default: return '';
    }
  }

  getTypeLabel(type: string): string {
    switch(type) {
      case 'DEPOSIT': return 'Dépôt';
      case 'WITHDRAW': return 'Retrait';
      case 'TRANSFER': return 'Transfert';
      case 'PAYMENT': return 'Paiement';
      default: return type;
    }
  }
}