import { Injectable } from '@angular/core';
import { Repository } from './repository';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Client } from '../models/client.model';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClientService extends Repository<Client> {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {
    super(http, 'api/users')
  }

  deleteClient(clientId: String): Observable<any> {
      return this.http
        .delete(`${this.apiUrl}api/users/${clientId}`)
        .pipe(
          catchError((error: HttpErrorResponse) => {
            let errorMessage = 'An error occurred while deleting the client.';
            if (error.status === 404) {
              errorMessage = 'client not found.';
            }
            console.error('Error fetching client:', error);
            return throwError(() => new Error(errorMessage));
          }),
        );
    }

  updateActiveStatus(userId: string, isActive: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}api/users/${userId}/active-status`, { isActive }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating active status', error);
        return throwError(() => new Error('An error occurred while updating active status.'));
      })
    );
  }

  updateSuspensionStatus(userId: string, isSuspended: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}api/users/${userId}/suspension-status`, { isSuspended }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating suspension status', error);
        return throwError(() => new Error('An error occurred while updating suspension status.'));
      })
    );
  }
}