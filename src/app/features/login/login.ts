import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  constructor(private router: Router) {}

  loginAsClient() {
    localStorage.setItem('role', 'client');
    this.router.navigate(['/dashboard']);
  }

  loginAsAgent() {
    localStorage.setItem('role', 'agent');
    this.router.navigate(['/admin/wallets']);
  }
}