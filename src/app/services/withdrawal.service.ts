import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { WithdrawalRequest } from '../models/wallet.model';

@Injectable({
  providedIn: 'root'
})
export class WithdrawalService {
  private apiUrl = `${environment.apiUrl}api/admin/withdrawals`;

  constructor(private http: HttpClient) { }

  getPendingWithdrawals(): Observable<WithdrawalRequest[]> {
    return this.http.get<WithdrawalRequest[]>(`${this.apiUrl}/pending`);
  }

  getWithdrawalById(id: string): Observable<WithdrawalRequest> {
    return this.http.get<WithdrawalRequest>(`${this.apiUrl}/${id}`);
  }

  approveWithdrawal(id: string): Observable<WithdrawalRequest> {
    return this.http.put<WithdrawalRequest>(`${this.apiUrl}/${id}/approve`, {});
  }

  rejectWithdrawal(id: string): Observable<WithdrawalRequest> {
    return this.http.put<WithdrawalRequest>(`${this.apiUrl}/${id}/reject`, {});
  }

  markAsPaid(id: string): Observable<WithdrawalRequest> {
    return this.http.put<WithdrawalRequest>(`${this.apiUrl}/${id}/mark-paid`, {});
  }
}
