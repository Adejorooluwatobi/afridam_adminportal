import { BaseModel } from './../models/base-model';
import { IRepository } from '../shared/irepository';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export abstract class Repository<T extends BaseModel> implements IRepository<T> {
    protected url: string;
    constructor(protected httpClient: HttpClient, private endpoint: string) {
        this.url = `${environment.apiUrl}${endpoint}`;
    }
    create(item: T): Observable<string> {
        return this.httpClient
        .post<string>(this.url, item);
    }

    update(item: T, id?: string): Observable<any> {
        if (id){
            return this.httpClient
            .put<T>(`${this.url}/${id}`, item);
        } else {
        return this.httpClient
        .put<T>(`${this.url}`, item);
        }
    }
    get(id: string): Observable<any> {
        return this.httpClient
        .get<any>(`${this.url}/${id}`);
    }
    list(queryOptions?: any): Observable<any> {
        return this.httpClient
        .get<any>(this.url);
    }
    delete(id: string): Observable<T> {
        return this.httpClient
        .delete<T>(`${this.url}/${id}`);
    }
    toggleStatus(id: string, status: boolean): Observable<any> {
        const payload = { id: id, isActive: status };
        return this.httpClient
          .put<T>(`${this.url}/updatestatus`, payload);
      }
}
