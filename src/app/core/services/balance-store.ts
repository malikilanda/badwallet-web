import { Injectable, signal } from '@angular/core';
import { WalletApiService } from './wallet-api';

@Injectable({ providedIn: 'root' })
export class BalanceStore {
  readonly balance = signal<number>(0);
  readonly phone = signal<string>('');
  readonly walletId = signal<number>(0);
  readonly walletCode = signal<string>('');

  constructor(private api: WalletApiService) {}

  setPhone(phone: string) {
    this.phone.set(phone);
    this.refresh();
  }

  refresh() {
    if (this.phone()) {
      this.api.getBalance(this.phone()).subscribe(data => {
        this.balance.set(data.balance);
      });
    }
  }

  setWalletInfo(id: number, code: string) {
    this.walletId.set(id);
    this.walletCode.set(code);
  }
}