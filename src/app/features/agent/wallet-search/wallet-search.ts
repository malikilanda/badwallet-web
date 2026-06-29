import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WalletApiService, Wallet } from '../../../core/services/wallet-api';
import { XofPipe } from '../../../shared/pipes/xof-pipe';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-wallet-search',
  standalone: true,
  imports: [CommonModule, FormsModule, XofPipe, Navbar],
  templateUrl: './wallet-search.html',
  styleUrl: './wallet-search.scss'
})
export class WalletSearch {
  phone = '';
  wallet: Wallet | null = null;
  loading = false;
  error = '';

  constructor(private walletApi: WalletApiService) {}

  search() {
    if (!this.phone) return;
    this.loading = true;
    this.error = '';
    this.wallet = null;

    this.walletApi.getWalletByPhone(this.phone).subscribe({
      next: (wallet) => {
        this.wallet = wallet;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Portefeuille non trouvé';
        this.loading = false;
      }
    });
  }
}