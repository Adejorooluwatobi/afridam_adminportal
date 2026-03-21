// import { MsalService } from '@azure/msal-angular';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, throwError } from 'rxjs';
import { UserData } from '../models/user-data';
import { environment } from '../../environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { AdminType } from '../models/admin-type.enum';
import { PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface LoginResponse {
  accessToken: string;
  email?: string;
  userName?: string;
  displayName?: string;
  type?: AdminType | string;
  role?: string;
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<UserData | null>;
  public currentUser: Observable<UserData | null>;

  private platformId = inject(PLATFORM_ID);

  constructor(private httpClient: HttpClient) {
    let userInfo: UserData | null = null;
    if (isPlatformBrowser(this.platformId)) {
      const storedUser = localStorage.getItem('userInfo');
      userInfo = storedUser ? JSON.parse(storedUser) : null;
    }
    this.currentUserSubject = new BehaviorSubject<UserData | null>(userInfo);
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get CurrentUserValue(): UserData | null {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.httpClient.post<LoginResponse>(`${environment.apiUrl}api/auth/admin/login`, { email, password })
      .pipe(
        map(res => {
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('token', res.accessToken);
            const userInfo: UserData = { 
              email: res.email || email, 
              name: res.displayName || res.userName || 'Admin', 
              type: (res.type || res.role || AdminType.SUPER_ADMIN) as AdminType 
            };
            localStorage.setItem('userInfo', JSON.stringify(userInfo));
            this.currentUserSubject.next(userInfo);
          }
          return res;
        })
      );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      localStorage.removeItem('userInfo');
    }
    this.currentUserSubject.next(null);
  }

  GetAccessToken(): string {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('token') || '';
    }
    return '';
  }

  isAuthenticated(): boolean {
    return !!(this.GetAccessToken() && this.CurrentUserValue);
  }

  register(adminData: any): Observable<any> {
    return this.httpClient.post<any>(`${environment.apiUrl}api/auth/admin/register`, adminData);
  }

  getdetailS():Observable<any>
  {
    return this.httpClient.get(`${environment.apiUrl}api/admins/me`).pipe(
        catchError((error: HttpErrorResponse) => {
          let errorMessage = 'An error occurred while fetching uid.';
          console.error('Error retreiving info', error);
          return throwError(() => new Error('Failed to fetch'));
        })
      );
  }
}
