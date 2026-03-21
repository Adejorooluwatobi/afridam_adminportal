import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Repository } from './repository';
import { Admin, WebhookLog } from '../models/admin.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminService extends Repository<Admin> {
  constructor(httpClient: HttpClient) {
    super(httpClient, 'api/admins');
  }

  registerAdmin(adminData: any): Observable<any> {
    return this.httpClient.post<any>(`${environment.apiUrl}api/auth/admin/register`, adminData);
  }

  getWebhookLogs(): Observable<any> {
    return this.httpClient.get<any>(`${this.url}/logs/webhooks`);
  }

  updateActiveStatus(adminId: string, isActive: boolean): Observable<any> {
    return this.httpClient.put<any>(`${this.url}/${adminId}/active-status`, { isActive });
  }

  updateSuspensionStatus(adminId: string, isSuspended: boolean): Observable<any> {
    return this.httpClient.put<any>(`${this.url}/${adminId}/suspension-status`, { isSuspended });
  }
}
