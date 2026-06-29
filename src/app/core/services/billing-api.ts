import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Facture {
  id: number;
  reference: string;
  walletCode: string;
  serviceName: string;
  amount: number;
  status: string;
  mois: string;
  paidAt: string | null;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class BillingApiService {
  private readonly BASE = 'http://localhost:8080/api/external/factures';

  constructor(private http: HttpClient) {}

  getFacturesCourantes(walletCode: string, unite?: string): Observable<Facture[]> {
    let url = `${this.BASE}/${walletCode}/current`;
    if (unite) url += `?unite=${unite}`;
    return this.http.get<Facture[]>(url);
  }

  getFacturesByPeriode(walletCode: string, debut: string, fin: string): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.BASE}/${walletCode}/periode?debut=${debut}&fin=${fin}`);
  }
}