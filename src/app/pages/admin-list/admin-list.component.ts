import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { Admin } from '../../models/admin.model';

@Component({
  selector: 'app-admin-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-list.component.html'
})
export class AdminListComponent implements OnInit {
  admins: Admin[] = [];
  loading = false;
  error = '';

  totalAdmins = 0;
  activeAdmins = 0;
  inactiveAdmins = 0;

  constructor(
    private router: Router,
    private adminService: AdminService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadAdmins();
  }

  loadAdmins(): void {
    this.loading = true;
    this.error = '';
    this.adminService.list().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.admins = data.resultData || data || [];
          this.calculateStats();
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load admins';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  calculateStats() {
    this.totalAdmins = this.admins.length;
    // Admins only seem to have isActive and no isSuspended based on recent edits to Admin component, but let's check safety.
    this.activeAdmins = this.admins.filter(a => a.isActive).length;
    this.inactiveAdmins = this.admins.filter(a => !a.isActive).length;
  }

  getInitials(name: string): string {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'A';
  }

  statusMap: { [key: string]: string } = {
    'true': 'sp-active',
    'false': 'sp-inactive'
  };

  navigate(path: string, id?: string | null): void {
    const fullPath = path.startsWith('/page') ? path : `/page${path}`;
    if (id) {
      this.router.navigate([fullPath, id]);
    } else {
      this.router.navigate([fullPath]);
    }
  }

  stopPropagation(event: Event): void {
    event.stopPropagation();
  }
}
