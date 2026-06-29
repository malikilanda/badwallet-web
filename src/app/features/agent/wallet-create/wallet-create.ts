import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { WalletApiService } from '../../../core/services/wallet-api';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-wallet-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Navbar],
  templateUrl: './wallet-create.html',
  styleUrl: './wallet-create.scss'
})
export class WalletCreate implements OnInit {
  createForm!: FormGroup;
  success = '';
  error = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private walletApi: WalletApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.createForm = this.fb.group({
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\+221[0-9]{9}$/)]],
      email: ['', [Validators.required, Validators.email]],
      initialBalance: [0, [Validators.required, Validators.min(0)]],
      code: ['', Validators.required],
      currency: ['XOF', Validators.required]
    });
  }

  submit() {
    if (this.createForm.invalid) return;
    this.loading = true;
    this.error = '';
    this.success = '';

    this.walletApi.createWallet(this.createForm.value).subscribe({
      next: (wallet) => {
        this.success = `Portefeuille ${wallet.code} créé avec succès !`;
        this.createForm.reset({ currency: 'XOF', initialBalance: 0 });
        this.loading = false;
      },
      error: (err) => {
        this.error = err.userMessage || 'Erreur lors de la création';
        this.loading = false;
      }
    });
  }
}