import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, throwError } from 'rxjs';
import { Product } from '../models/product';
import { ProductDTO } from '../models/product.dto';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}api/products`, {});
  }

  getProduct(productId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/products/${productId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the product.';
        if (error.status === 404) {
          errorMessage = 'Product not found.';
        }
        console.error('Error fetching product:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  deleteProduct(productId: String): Observable<any> {
    return this.http.delete(`${this.apiUrl}api/products/${productId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the product.';
        if (error.status === 404) {
          errorMessage = 'Product not found.';
        }
        console.error('Error fetching product:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  getProductByCategory(categoryCode: string): Observable<any> {
    return this.http
      .get(`${this.apiUrl}api/products/category/${categoryCode}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          let errorMessage = 'An error occurred while fetching the product.';
          if (error.status === 404) {
            errorMessage = 'Product not found.';
          }
          console.error('Error fetching product:', error);
          return throwError(() => new Error(errorMessage));
        })
      );
  }

  searchProduct(term: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/products/search/${term}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while fetching the product.';
        if (error.status === 404) {
          errorMessage = 'Product not found.';
        }
        console.error('Error fetching product:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  createProduct(product: ProductDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}api/products`, product).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while adding product.';
        console.error('Error adding booklet', error);
        return throwError(() => new Error('Failed creation'));
      })
    );
  }

  updateProduct(product: ProductDTO, productId: string): Observable<any> {
    return this.http
      .put(`${this.apiUrl}api/products/${productId}`, product)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          let errorMessage = 'An error occurred while updating product.';
          console.error('Error updating products', error);
          return throwError(() => new Error('Failed update'));
        })
      );
  }

  getProductsByVendorId(vendorId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}api/products/vendor/${vendorId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred while retreiving product.';
        console.error('Error ', error);
        return throwError(() => new Error('Failed to adding'));
      })
    );
  }
}
