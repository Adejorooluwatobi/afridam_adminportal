import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { SpecilaistDTO } from '../models/specialist.dto';

@Injectable({
  providedIn: 'root',
})
export class SpecialistService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}
  getspecialists(): Observable<any> {
    return this.http.get(`${this.apiUrl}api/specialists`, {});
  }

  getspecialistsByType(type: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/specialists/type/${type}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = `An error occurred while fetching the specialist type: ${type}.`;
        console.error('Error fetching specialist by type:', error);
        return throwError(() => new Error(errorMessage));
      }),
    );
  }

  getspecialistsByStatus(status: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/specialists/status/${status}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = `An error occurred while fetching the specialist status: ${status}.`;
        console.error('Error fetching specialist by status:', error);
        return throwError(() => new Error(errorMessage));
      }),
    );
  }

  getspecialistme(): Observable<any> {
    return this.http.get(`${this.apiUrl}api/specialists/me`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the specialist.';
        if (error.status === 404) {
          errorMessage = 'specialist not found.';
        }
        console.error('Error fetching specialist:', error);
        return throwError(() => new Error(errorMessage));
      }),
    );
  }

  getspecialist(specialistId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/specialists/${specialistId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the specialist.';
        if (error.status === 404) {
          errorMessage = 'specialist not found.';
        }
        console.error('Error fetching specialist:', error);
        return throwError(() => new Error(errorMessage));
      }),
    );
  }

  deletespecialist(specialistId: String): Observable<any> {
    return this.http
      .delete(`${this.apiUrl}api/specialists/${specialistId}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          let errorMessage = 'An error occurred while deleting the specialist.';
          if (error.status === 404) {
            errorMessage = 'specialist not found.';
          }
          console.error('Error fetching specialist:', error);
          return throwError(() => new Error(errorMessage));
        }),
      );
  }

  createspecialist(specialist: SpecilaistDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}api/specialists`, specialist).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while adding specialist.';
        console.error('Error adding specialist', error);
        return throwError(() => new Error('Failed to adding'));
      }),
    );
  }

  updatespecialist(
    specialist: SpecilaistDTO,
    specialistId: string,
  ): Observable<any> {
    return this.http
      .put(`${this.apiUrl}api/specialists/${specialistId}`, specialist)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          let errorMessage = 'An error occurred while updating specialist.';
          console.error('Error adding update', error);
          return throwError(() => new Error('Failed to update'));
        }),
      );
  }

  updatespecialiststatus(
    specialistId: string,
    status: 'PENDING' | 'APPROVED' | 'REJECTED',
  ): Observable<any> {
    return this.http
      .put(`${this.apiUrl}api/specialists/${specialistId}/approval-status`, { status })
      .pipe(
        catchError((error: HttpErrorResponse) => {
          let errorMessage = 'An error occurred while updating specialist status.';
          console.error('Error updating status', error);
          return throwError(() => new Error('Failed to update status'));
        }),
      );
  }

  updateActiveStatus(specialistId: string, isActive: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}api/specialists/${specialistId}/active-status`, { isActive }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating active status', error);
        return throwError(() => new Error('An error occurred while updating active status.'));
      })
    );
  }

  updateSuspensionStatus(specialistId: string, isSuspended: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}api/specialists/${specialistId}/suspension-status`, { isSuspended }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating suspension status', error);
        return throwError(() => new Error('An error occurred while updating suspension status.'));
      })
    );
  }
}
