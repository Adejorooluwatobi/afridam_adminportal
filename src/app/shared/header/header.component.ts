import { Component, EventEmitter, Output, Input, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() pageTitle = 'Dashboard';
  @Output() toggleSidebar = new EventEmitter<void>();

  isProfileOpen = false;
  isNotifOpen = false;
  isMobSearchOpen = false;
  isDark = false;

  constructor(
    public router: Router,
    public authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  toggleDropdown(type: 'profile' | 'notif' | 'search', event?: Event) {
    if (event) event.stopPropagation();
    
    if (type === 'profile') {
      this.isProfileOpen = !this.isProfileOpen;
      this.isNotifOpen = false;
      this.isMobSearchOpen = false;
    } else if (type === 'notif') {
      this.isNotifOpen = !this.isNotifOpen;
      this.isProfileOpen = false;
      this.isMobSearchOpen = false;
    } else if (type === 'search') {
      this.isMobSearchOpen = !this.isMobSearchOpen;
      this.isProfileOpen = false;
      this.isNotifOpen = false;
    }
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light');
    }
  }

  logout() {
    this.isProfileOpen = false;
    this.router.navigate(['/login']);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    this.isProfileOpen = false;
    this.isNotifOpen = false;
    // We don't close search automatically as it might be annoying, 
    // but the mobile search has its own close button.
  }
}
