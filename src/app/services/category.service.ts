import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { CategoryModel } from '../models/category';
import { CategoryDTO } from '../models/category.dto';
import { updateCategoryDTO } from '../models/update-category.dto';

import { Repository } from './repository';

@Injectable({
  providedIn: 'root',
})
export class CategoryService extends Repository<CategoryModel> {
  constructor(httpClient: HttpClient) {
    super(httpClient, 'api/categories');
  }
}
