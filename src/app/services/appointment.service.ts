import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { appointmentModel } from '../models/appointment';

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAllAppointments(): Observable<appointmentModel[]> {
   return this.http.get<appointmentModel[]>(`${this.apiUrl}api/appointments/all`);
  }

  getAppointment(appointmentId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/appointments/${appointmentId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the appointment.';
        if (error.status === 404) {
          errorMessage = 'appointment not found.';
        }
        console.error('Error fetching appointment:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

updateAppointment(apppointment: appointmentModel, appointmentId: string): Observable<any> {
    return this.http
      .put(`${this.apiUrl}api/appointments/${appointmentId}`, apppointment)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          let errorMessage = 'An error occurred while updating apppointment.';
          console.error('Error updating apppointment', error);
          return throwError(() => new Error('Failed update'));
        })
      );
  }

  assignSpecialistsToAppointment(appointmentId: string, specialistIds: string[]): Observable<any> {
    return this.http.post(`${this.apiUrl}api/appointments/${appointmentId}/assign-specialists`, { specialistIds }).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while assigning specialists.';
        if (error.status === 400) {
          errorMessage = 'Bad request - Invalid appointment or specialists.';
        } else if (error.status === 404) {
          errorMessage = 'Appointment or specialist not found.';
        }
        console.error('Error assigning specialists:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  
}
