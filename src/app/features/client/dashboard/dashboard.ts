import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BalanceStore } from '../../../core/services/balance-store';
import { WalletApiService } from '../../../core/services/wallet-api';
import { XofPipe } from '../../../shared/pipes/xof-pipe';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, XofPipe, Navbar, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  balanceStore = inject(BalanceStore);
  phone = '';
  wallet: any = null;
  error = '';
  loading = false;

  constructor(private walletApi: WalletApiService, private router: Router) {}

  ngOnInit() {
    const savedPhone = localStorage.getItem('phone');
    if (savedPhone) {
      this.phone = savedPhone;
      this.loadWallet();
    } else {
      this.balanceStore.phone.set('');
      this.balanceStore.balance.set(0);
      this.wallet = null;
    }
  }

  loadWallet() {
    if (!this.phone) return;
    this.loading = true;
    this.error = '';
    this.walletApi.getWalletByPhone(this.phone).subscribe({
      next: (wallet) => {
        this.wallet = wallet;
        this.balanceStore.setPhone(this.phone);
        this.balanceStore.setWalletInfo(wallet.id, wallet.code);
        localStorage.setItem('phone', this.phone);
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Portefeuille non trouvé';
        this.loading = false;
      }
    });
  }
}