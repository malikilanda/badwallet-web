import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BalanceStore } from '../../../core/services/balance-store';
import { WalletApiService } from '../../../core/services/wallet-api';
import { XofPipe } from '../../../shared/pipes/xof-pipe';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, XofPipe, Navbar],
  templateUrl: './transfer.html',
  styleUrl: './transfer.scss'
})
export class Transfer implements OnInit {
  balanceStore = inject(BalanceStore);
  transferForm!: FormGroup;
  success = '';
  error = '';
  loading = false;

  constructor(private fb: FormBuilder, private walletApi: WalletApiService) {}

  ngOnInit() {
    this.transferForm = this.fb.group({
      receiverPhone: ['', [Validators.required, Validators.pattern(/^\+221[0-9]{9}$/)]],
      amount: [null, [Validators.required, Validators.min(1)]]
    });
  }

  submit() {
    if (this.transferForm.invalid) return;
    this.loading = true;
    this.error = '';
    this.success = '';

    const { receiverPhone, amount } = this.transferForm.value;
    const senderPhone = this.balanceStore.phone();

    if (receiverPhone === senderPhone) {
      this.error = 'Le destinataire doit être différent de l\'expéditeur';
      this.loading = false;
      return;
    }

    this.walletApi.transfer(senderPhone, receiverPhone, amount).subscribe({
      next: () => {
        this.success = `Transfert de ${amount} XOF effectué avec succès !`;
        this.balanceStore.refresh();
        this.transferForm.reset();
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Erreur lors du transfert';
        this.loading = false;
      }
    });
  }
}