import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { ToastrService } from '../../services/toastr.service';
import { Admin } from '../../models/admin.model';

@Component({
  selector: 'app-admin-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-view.component.html'
})
export class AdminViewComponent implements OnInit {
  admin: Admin | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadAdmin(id);
    }
  }

  loadAdmin(id: string): void {
    this.loading = true;
    this.error = '';
    this.adminService.get(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.admin = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load admin details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/admins']);
  }

  getInitials(name: string): string {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'A';
  }

  toggleActiveStatus(): void {
    if (!this.admin || !this.admin.id) return;
    const newStatus = !this.admin.isActive;
    this.adminService.updateActiveStatus(this.admin.id, newStatus).subscribe({
      next: () => {
        this.zone.run(() => {
          if (this.admin) this.admin.isActive = newStatus;
          this.toastr.success(`Account ${newStatus ? 'activated' : 'deactivated'} successfully`);
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.toastr.error('Failed to update status');
        });
      }
    });
  }

  toggleSuspensionStatus(): void {
    if (!this.admin || !this.admin.id) return;
    const newStatus = !this.admin.isSuspended;
    this.adminService.updateSuspensionStatus(this.admin.id, newStatus).subscribe({
      next: () => {
        this.zone.run(() => {
          if (this.admin) this.admin.isSuspended = newStatus;
          this.toastr.success(`Account ${newStatus ? 'suspended' : 'unsuspended'} successfully`);
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.toastr.error('Failed to update suspension status');
        });
      }
    });
  }
}
