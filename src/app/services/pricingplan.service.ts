import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { PricingplanModel } from '../models/PricingPlan';
import { PricingplanDTO } from '../models/PricingPlan.dto';

import { Repository } from './repository';

@Injectable({
  providedIn: 'root',
})
export class PricingplanService extends Repository<PricingplanModel> {
  constructor(httpClient: HttpClient) {
    super(httpClient, 'api/pricing-plans');
  }

  getpricingplans(): Observable<any> {
    return this.list();
  }
}
