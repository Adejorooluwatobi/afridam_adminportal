import { Component, HostListener, OnInit } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent, CommonModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent implements OnInit {
  isMobOpen = false;
  isCollapsed = false;
  currentPageTitle = 'Dashboard';

  private titles: { [key: string]: string } = {
    '/dashboard': 'Dashboard',
    '/records': 'Records List',
    '/user-profile': 'User Profile',
    '/view-record': 'View Record',
    '/edit-record': 'Edit Record',
    '/new-record': 'New Record Form',
    '/settings': 'Settings',
  };

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentPageTitle = this.titles[event.urlAfterRedirects] || 'Dashboard';
      if (this.isMob()) this.closeMob();
    });
  }

  isMob() {
    return window.innerWidth <= 900;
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
    if (!this.isMob()) {
      this.isMobOpen = false;
    }
  }
}
