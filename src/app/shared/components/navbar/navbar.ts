import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BalanceStore } from '../../../core/services/balance-store';
import { XofPipe } from '../../pipes/xof-pipe';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, XofPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  balanceStore = inject(BalanceStore);
  role = localStorage.getItem('role');

  constructor(private router: Router) {}
logout() {
  localStorage.removeItem('role');
  localStorage.removeItem('phone');
  this.router.navigate(['/login']);
}
}