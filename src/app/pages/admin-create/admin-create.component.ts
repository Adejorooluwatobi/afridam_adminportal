import { Component, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { AdminType } from '../../models/admin-type.enum';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-admin-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-create.component.html'
})
export class AdminCreateComponent {
  adminData = {
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    phoneNo: '',
    type: AdminType.OPERATIONS_ADMIN
  };
  
  adminTypes = Object.values(AdminType);
  submitting = false;

  constructor(
    private router: Router,
    private adminService: AdminService,
    private toastr: ToastrService,
    private zone: NgZone
  ) {}

  goBack(): void {
    this.router.navigate(['/page/admins']);
  }

  saveAdmin(): void {
    this.submitting = true;
    this.adminService.registerAdmin(this.adminData).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Admin registered successfully');
          this.router.navigate(['/page/admins']);
          this.submitting = false;
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          this.toastr.error(err.message || 'Failed to register admin');
          this.submitting = false;
        });
      }
    });
  }
}
