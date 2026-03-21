import { Component, OnInit, EventEmitter, Output, Input, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { Notification } from '../../models/notification';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  @Input() pageTitle = 'Dashboard';
  @Output() toggleSidebar = new EventEmitter<void>();

  isProfileOpen = false;
  isNotifOpen = false;
  isMobSearchOpen = false;
  isDark = false;
  isAllNotifsModalOpen = false;

  notifications: Notification[] = [];
  unreadCount = 0;

  constructor(
    public router: Router,
    public authService: AuthService,
    private notificationService: NotificationService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.loadNotifications();
  }

  loadNotifications() {
    // Assuming backend endpoint is implemented or returning mocked data
    this.notificationService.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data || [];
        this.unreadCount = this.notifications.filter(n => !n.isRead).length;
      },
      error: (err) => console.error('Failed to load notifications', err)
    });
  }

  markAsRead(id: string, event?: Event) {
    if (event) event.stopPropagation();
    this.notificationService.markNotificationAsRead(id).subscribe({
      next: () => {
        const notif = this.notifications.find(n => n.id === id);
        if (notif) notif.isRead = true;
        this.unreadCount = this.notifications.filter(n => !n.isRead).length;
      }
    });
  }

  markAllAsRead(event?: Event) {
    if (event) event.stopPropagation();
    this.notificationService.markAllNotificationsAsRead().subscribe({
      next: () => {
        this.notifications.forEach(n => n.isRead = true);
        this.unreadCount = 0;
      }
    });
  }

  openAllNotifsModal(event?: Event) {
    if (event) event.stopPropagation();
    this.isNotifOpen = false;
    this.isAllNotifsModalOpen = true;
  }

  closeAllNotifsModal() {
    this.isAllNotifsModalOpen = false;
  }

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
    this.isAllNotifsModalOpen = false;
    // We don't close search automatically as it might be annoying, 
    // but the mobile search has its own close button.
  }
}
