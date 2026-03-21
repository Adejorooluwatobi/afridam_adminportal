import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SubscriptionService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  grantSessions(userId: string, sessions: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}api/subscriptions/grant-sessions`, { userId, sessions }).pipe(
      catchError(this.handleError)
    );
  }

  grantPlan(userId: string, planId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}api/subscriptions/grant-plan`, { userId, planId }).pipe(
      catchError(this.handleError)
    );
  }

  toggleAutoRenew(subscriptionId: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}api/subscriptions/${subscriptionId}/auto-renew`, {}).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      // A client-side or network error occurred.
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // The backend returned an unsuccessful response code.
      errorMessage = error.error?.message || `Error Code: ${error.status}
Message: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
