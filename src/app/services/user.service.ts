import { Injectable } from '@angular/core';
import { Repository } from './repository';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService extends Repository<User> {

  constructor(httpClient: HttpClient) {
    super(httpClient, 'api/admin')
  }
}