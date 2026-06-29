import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Wallet {
  id: number;
  phoneNumber: string;
  email: string;
  balance: number;
  code: string;
  currency: string;
  createdAt: string;
}

export interface Transaction {
  id: number;
  type: string;
  amount: number;
  fees: number;
  description: string;
  createdAt: string;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class WalletApiService {
  private readonly BASE = 'http://localhost:8080/api/wallets';

  constructor(private http: HttpClient) {}

  getWallets(page = 0, size = 10): Observable<PageResponse<Wallet>> {
    return this.http.get<PageResponse<Wallet>>(`${this.BASE}?page=${page}&size=${size}`);
  }

  getWalletByPhone(phone: string): Observable<Wallet> {
    return this.http.get<Wallet>(`${this.BASE}/${phone}`);
  }

  getBalance(phone: string): Observable<any> {
    return this.http.get<any>(`${this.BASE}/${phone}/balance`);
  }

  createWallet(data: any): Observable<Wallet> {
    return this.http.post<Wallet>(this.BASE, data);
  }

  deposit(id: number, amount: number, paymentMethod: string): Observable<Wallet> {
    return this.http.post<Wallet>(`${this.BASE}/${id}/deposit`, { amount, paymentMethod });
  }

  withdraw(phoneNumber: string, amount: number): Observable<Wallet> {
    return this.http.post<Wallet>(`${this.BASE}/withdraw`, { phoneNumber, amount });
  }

  transfer(senderPhone: string, receiverPhone: string, amount: number): Observable<any> {
    return this.http.post<any>(`${this.BASE}/transfer`, { senderPhone, receiverPhone, amount });
  }

  payFacture(phoneNumber: string, serviceName: string, amount: number): Observable<any> {
    return this.http.post<any>(`${this.BASE}/pay`, { phoneNumber, serviceName, amount });
  }

  payFacturesSpecifiques(phoneNumber: string, serviceName: string, factureReferences: string[]): Observable<any> {
    return this.http.post<any>(`${this.BASE}/pay-factures`, { phoneNumber, serviceName, factureReferences });
  }

  getTransactions(phone: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.BASE}/${phone}/transactions`);
  }
}