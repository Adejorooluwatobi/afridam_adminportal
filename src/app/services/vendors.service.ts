import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VendorsService {
   private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getVendors(): Observable<any> {
    return this.http.get(`${this.apiUrl}api/vendors`, {});
  }

  getVendor(vendorId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/vendors/${vendorId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the vendor.';
        if (error.status === 404) {
          errorMessage = 'Vendor not found.';
        }
        console.error('Error fetching vendor:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  deleteVendor(vendorId: String): Observable<any> {
    return this.http.delete(`${this.apiUrl}api/vendors/${vendorId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while deleting the vendor.';
        if (error.status === 404) {
          errorMessage = 'vendor not found.';
        }
        console.error('Error fetching vendor:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  } 

  updateVendorStatus(vendorId: string, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}api/vendors/${vendorId}/approval-status`, { status }).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while updating vendor status.';
        console.error('Error updating status', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  updateActiveStatus(vendorId: string, isActive: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}api/vendors/${vendorId}/active-status`, { isActive }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating active status', error);
        return throwError(() => new Error('An error occurred while updating active status.'));
      })
    );
  }

  updateSuspensionStatus(vendorId: string, isSuspended: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}api/vendors/${vendorId}/suspension-status`, { isSuspended }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating suspension status', error);
        return throwError(() => new Error('An error occurred while updating suspension status.'));
      })
    );
  }

}
