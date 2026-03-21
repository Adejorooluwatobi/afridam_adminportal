import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  private platformId = inject(PLATFORM_ID);
  
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Always allow during server-side rendering to prevent redirect loops during pre-rendering
    if (!isPlatformBrowser(this.platformId)) {
      return true;
    }
    
    if (this.authService.isAuthenticated()) {
      return true;
    } else {
      // Store the attempted URL for redirect after login
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }
  }
}
