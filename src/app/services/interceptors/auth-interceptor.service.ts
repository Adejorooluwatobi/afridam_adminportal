import { HttpEvent, HttpHandler, HttpHandlerFn, HttpInterceptor, HttpInterceptorFn, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from '../auth.service';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ToastrService } from '../toastr.service';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthInterceptorService implements HttpInterceptor {

//   constructor(private authService: AuthService) {}

//   intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
//     // Retrieve access token from AuthService
//     const accessToken = this.authService.GetAccessToken();

//     // Clone the request and add Authorization header if token is available
//     if (accessToken) {
//       req = req.clone({
//         setHeaders: {
//           Authorization: `Bearer ${accessToken}`
//         }
//       });
//     }

//     // Pass the request to the next handler
//     return next.handle(req);
//   }
// }
export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  let modifiedReq = req;
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastr = inject(ToastrService);
  const accessToken = authService.GetAccessToken();
  
  // Add Authorization header if token exists
  if (accessToken) {
    modifiedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`
      }
    });
  }

  return next(modifiedReq).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log('HTTP Error intercepted:', error);
      
      // Check if the error is related to token expiration or unauthorized access
      if (error.status === 401) {
        console.log('Token expired or unauthorized. Logging out user.');
        
        // Show notification to user
        toastr.show('Your session has expired. Please log in again.', {
          classname: 'bg-warning text-white',
          delay: 3000,
          autohide: true
        });
        
        // Clear user data and redirect to login
        authService.logout();
        router.navigate(['/login']);
        
        return throwError(() => new Error('Session expired'));
      }
      
      // Check for other authentication-related errors
      if (error.status === 403) {
        console.log('Access forbidden.');
        toastr.show('You do not have permission to access this resource.', {
          classname: 'bg-danger text-white',
          delay: 3000,
          autohide: true
        });
      }
      
      // For network errors or server unavailable
      if (error.status === 0 || error.status >= 500) {
        console.log('Server error or network issue.');
        toastr.show('Unable to connect to server. Please try again later.', {
          classname: 'bg-danger text-white',
          delay: 5000,
          autohide: true
        });
      }
      
      // Re-throw the error for other components to handle
      return throwError(() => error);
    })
  );
};
