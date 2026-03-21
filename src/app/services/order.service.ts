import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, throwError } from 'rxjs';
import { Order } from '../models/order';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getOrders(): Observable<any> {
    return this.http.get(`${this.apiUrl}api/orders`).pipe(
      catchError(this.handleError)
    );
  }

  getOrder(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/orders/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  updateOrderStatus(id: string, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}api/orders/${id}`, { status }).pipe(
      catchError(this.handleError)
    );
  }

  deleteOrder(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}api/orders/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  getOrdersByUser(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/orders/user/${userId}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    if (error.status === 404) {
      errorMessage = 'Order not found';
    } else if (error.error && error.error.message) {
      errorMessage = error.error.message;
    }
    console.error('OrderService Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
