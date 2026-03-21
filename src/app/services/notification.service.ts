import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Notification } from '../models/notification';

interface ApiResponse<T> {
  succeeded: boolean;
  message: string;
  resultData: T;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = `${environment.apiUrl}api/notifications`;

  constructor(private http: HttpClient) { }

  /**
   * Fetches all notifications for the current user.
   * @returns An Observable of an array of Notification objects.
   */
  getNotifications(): Observable<Notification[]> {
    return this.http.get<ApiResponse<Notification[]>>(`${this.apiUrl}/me`).pipe(
      map(res => res.resultData)
    );
  }

  /**
   * Fetches all notifications (Admin only).
   * @returns An Observable of an array of Notification objects.
   */
  getAllNotifications(): Observable<Notification[]> {
    return this.http.get<ApiResponse<Notification[]>>(`${this.apiUrl}/all`).pipe(
      map(res => res.resultData)
    );
  }

  /**
   * Marks a specific notification as read.
   * @param id The ID of the notification to mark as read.
   * @returns An Observable of the HTTP response.
   */
  markNotificationAsRead(id: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/read`, {});
  }

  /**
   * Marks all notifications for the current user as read.
   * @returns An Observable of the HTTP response.
   */
  markAllNotificationsAsRead(): Observable<any> {
    return this.http.patch(`${this.apiUrl}/mark-all-read`, {});
  }

  /**
   * Deletes a specific notification.
   * @param id The ID of the notification to delete.
   * @returns An Observable of the HTTP response.
   */
  deleteNotification(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  /**
   * Creates a new notification (Admin only).
   * @param notification The notification object to create.
   * @returns An Observable of the created Notification object.
   */
  createNotification(notification: Notification): Observable<Notification> {
    return this.http.post<ApiResponse<Notification>>(this.apiUrl, notification).pipe(
      map(res => res.resultData)
    );
  }
}
