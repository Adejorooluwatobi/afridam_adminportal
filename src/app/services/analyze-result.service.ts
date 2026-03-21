import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AnalyzeResultService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAnalyzeResultbyId(userId:string):Observable<any>
  {
    return this.http.get(`${this.apiUrl}api/v2/result/${userId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the results.';
        if (error.status === 404) {
          errorMessage = 'results not found.';
        }
        console.error('Error fetching results:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  getAll():Observable<any>
  {
    return this.http.get(`${this.apiUrl}api/v2/all`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the results.';
        if (error.status === 404) {
          errorMessage = 'results not found.';
        }
        console.error('Error fetching results:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

   deletescan(scanId: String): Observable<any> {
    return this.http.delete(`${this.apiUrl}api/v2/${scanId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while deleting the scan.';
        if (error.status === 404) {
          errorMessage = 'scan not found.';
        }
        console.error('Error deleting scan:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  getScanById(scanId:string):Observable<any>
  {
    return this.http.get(`${this.apiUrl}api/v2/${scanId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the results.';
        if (error.status === 404) {
          errorMessage = 'results not found.';
        }
        console.error('Error fetching results:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  updateScan(scanId: string, scanData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}api/v2/${scanId}`, scanData).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while updating the scan.';
        if (error.status === 404) {
          errorMessage = 'scan not found.';
        }
        console.error('Error updating scan:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

}
