import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WalletApiService, Wallet } from '../../../core/services/wallet-api';
import { XofPipe } from '../../../shared/pipes/xof-pipe';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-wallet-list',
  standalone: true,
  imports: [CommonModule, RouterLink, XofPipe, Navbar],
  templateUrl: './wallet-list.html',
  styleUrl: './wallet-list.scss'
})
export class WalletList implements OnInit {
  wallets: Wallet[] = [];
  totalPages = 0;
  currentPage = 0;
  totalElements = 0;
  loading = false;
  error = '';

  constructor(private walletApi: WalletApiService) {}

  ngOnInit() {
    this.loadWallets();
  }

  loadWallets(page = 0) {
    this.loading = true;
    this.walletApi.getWallets(page, 10).subscribe({
      next: (data) => {
        this.wallets = data.content;
        this.totalPages = data.totalPages;
        this.currentPage = data.number;
        this.totalElements = data.totalElements;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Erreur de chargement';
        this.loading = false;
      }
    });
  }

  prevPage() {
    if (this.currentPage > 0) this.loadWallets(this.currentPage - 1);
  }

  nextPage() {
    if (this.currentPage < this.totalPages - 1) this.loadWallets(this.currentPage + 1);
  }
}