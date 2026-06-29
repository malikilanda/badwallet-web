import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BalanceStore } from '../../../core/services/balance-store';
import { BillingApiService, Facture } from '../../../core/services/billing-api';
import { WalletApiService } from '../../../core/services/wallet-api';
import { XofPipe } from '../../../shared/pipes/xof-pipe';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CommonModule, FormsModule, XofPipe, Navbar],
  templateUrl: './bills.html',
  styleUrl: './bills.scss'
})
export class Bills implements OnInit {
  balanceStore = inject(BalanceStore);
  factures: Facture[] = [];
  selectedRefs: string[] = [];
  filtreService = '';
  loading = false;
  success = '';
  error = '';

  constructor(
    private billingApi: BillingApiService,
    private walletApi: WalletApiService
  ) {}

  ngOnInit() {
    this.loadFactures();
  }

  loadFactures() {
    const walletCode = this.balanceStore.walletCode();
    if (!walletCode) return;
    this.loading = true;
    this.billingApi.getFacturesCourantes(walletCode, this.filtreService || undefined).subscribe({
      next: (factures) => {
        this.factures = factures;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Erreur lors du chargement des factures';
        this.loading = false;
      }
    });
  }

  toggleSelection(ref: string) {
    const idx = this.selectedRefs.indexOf(ref);
    if (idx === -1) this.selectedRefs.push(ref);
    else this.selectedRefs.splice(idx, 1);
  }

  isSelected(ref: string): boolean {
    return this.selectedRefs.includes(ref);
  }

  payerSelection() {
    if (this.selectedRefs.length === 0) return;
    this.loading = true;
    this.error = '';
    this.success = '';

    const phone = this.balanceStore.phone();
    const serviceName = this.factures.find(f => this.selectedRefs.includes(f.reference))?.serviceName || '';

    this.walletApi.payFacturesSpecifiques(phone, serviceName, this.selectedRefs).subscribe({
      next: () => {
        this.success = 'Factures payées avec succès !';
        this.selectedRefs = [];
        this.balanceStore.refresh();
        this.loadFactures();
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Erreur lors du paiement';
        this.loading = false;
      }
    });
  }

  totalSelected(): number {
    return this.factures
      .filter(f => this.selectedRefs.includes(f.reference))
      .reduce((sum, f) => sum + f.amount, 0);
  }
}