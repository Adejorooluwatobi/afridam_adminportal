import { Component, HostListener, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { ToastContainerComponent } from '../toast-container/toast-container.component';


@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent, CommonModule, ToastContainerComponent],

  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent implements OnInit {
  isMobOpen = false;
  isCollapsed = false;
  currentPageTitle = 'Dashboard';

  private titles: { [key: string]: string } = {
    '/page/dashboard': 'Dashboard',
    '/page/users': 'User Management',
    '/page/appointments': 'Appointments',
    '/page/specialists': 'Specialists',
    '/page/scans': 'Medical Scans',
    '/page/price-plans': 'Price Plans',
    '/page/subscriptions': 'Subscriptions',
    '/page/products': 'Products',
    '/page/orders': 'Orders',
    '/page/categories': 'Categories',
    '/page/vendors': 'Vendors',
    '/page/transactions': 'Transactions',
    '/page/organisation-wallet': 'Org Wallet',
    '/page/withdrawals': 'Withdrawals',
    '/page/admins': 'Admin Management',
    '/page/webhooks': 'Webhooks',
    '/page/settings': 'System Settings',
    '/page/records': 'System Records',
  };

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // Find the best matching title
      const path = event.urlAfterRedirects;
      const key = Object.keys(this.titles).find(k => path.startsWith(k));
      this.currentPageTitle = key ? this.titles[key] : 'Dashboard';
      
      if (isPlatformBrowser(this.platformId) && this.isMob()) this.closeMob();
    });
  }

  isMob() {
    if (isPlatformBrowser(this.platformId)) {
      return window.innerWidth <= 900;
    }
    return false;
  }

  handleSbBtn() {
    if (this.isMob()) {
      this.isMobOpen ? this.closeMob() : this.openMob();
    } else {
      this.isCollapsed = !this.isCollapsed;
    }
  }

  openMob() {
    this.isMobOpen = true;
  }

  closeMob() {
    this.isMobOpen = false;
  }

  @HostListener('window:resize', [''])
  onResize(event: any) {
    if (isPlatformBrowser(this.platformId) && !this.isMob()) {
      this.isMobOpen = false;
    }
  }
}
