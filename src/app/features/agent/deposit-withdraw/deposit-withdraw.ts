import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { WalletApiService } from '../../../core/services/wallet-api';
import { XofPipe } from '../../../shared/pipes/xof-pipe';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-deposit-withdraw',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, XofPipe, Navbar],
  templateUrl: './deposit-withdraw.html',
  styleUrl: './deposit-withdraw.scss'
})
export class DepositWithdraw implements OnInit {
  depositForm!: FormGroup;
  withdrawForm!: FormGroup;
  activeTab = 'deposit';
  success = '';
  error = '';
  loading = false;

  constructor(private fb: FormBuilder, private walletApi: WalletApiService) {}

  ngOnInit() {
    this.depositForm = this.fb.group({
      walletId: [null, [Validators.required, Validators.min(1)]],
      amount: [null, [Validators.required, Validators.min(1)]],
      paymentMethod: ['CREDIT_CARD', Validators.required]
    });

    this.withdrawForm = this.fb.group({
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\+221[0-9]{9}$/)]],
      amount: [null, [Validators.required, Validators.min(1)]]
    });
  }

  deposit() {
    if (this.depositForm.invalid) return;
    this.loading = true;
    this.error = '';
    this.success = '';

    const { walletId, amount, paymentMethod } = this.depositForm.value;
    this.walletApi.deposit(walletId, amount, paymentMethod).subscribe({
      next: (wallet) => {
        this.success = `Dépôt de ${amount} XOF effectué sur le wallet ID ${walletId}. Nouveau solde : ${wallet.balance} XOF`;
        this.depositForm.reset({ paymentMethod: 'CREDIT_CARD' });
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Erreur lors du dépôt';
        this.loading = false;
      }
    });
  }

  withdraw() {
    if (this.withdrawForm.invalid) return;
    this.loading = true;
    this.error = '';
    this.success = '';

    const { phoneNumber, amount } = this.withdrawForm.value;
    this.walletApi.withdraw(phoneNumber, amount).subscribe({
      next: (wallet) => {
        const fees = Math.min(amount * 0.01, 5000);
        this.success = `Retrait de ${amount} XOF effectué (frais: ${fees} XOF). Nouveau solde : ${wallet.balance} XOF`;
        this.withdrawForm.reset();
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Erreur lors du retrait';
        this.loading = false;
      }
    });
  }
}