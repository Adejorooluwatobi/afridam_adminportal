import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Wallet, Transaction } from '../models/wallet.model';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  private apiUrl = `${environment.apiUrl}api/wallets`;

  constructor(private http: HttpClient) { }

  getOrganizationWallet(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/organization`);
  }

  getOrganizationTransactions(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/organization/transactions`);
  }
}
