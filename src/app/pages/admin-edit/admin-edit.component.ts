import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { Admin } from '../../models/admin.model';
import { AdminType } from '../../models/admin-type.enum';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-admin-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-edit.component.html'
})
export class AdminEditComponent implements OnInit {
  admin: Admin | null = null;
  loading = false;
  submitting = false;
  AdminType = AdminType;
  adminRoles = Object.values(AdminType);

  constructor(
    private route: ActivatedRoute,
    public router: Router,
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
          this.toastr.error('Failed to load admin details');
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/admins']);
  }

  updateAdmin(): void {
    if (!this.admin) return;
    this.submitting = true;
    this.adminService.update(this.admin, this.admin.id!).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Admin updated successfully');
          this.router.navigate(['/page/admins']);
          this.submitting = false;
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          this.toastr.error(err.message || 'Failed to update admin');
          this.submitting = false;
        });
      }
    });
  }
}
