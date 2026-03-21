import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { VendorsService } from '../../services/vendors.service';
import { Vendors } from '../../models/vendor';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-vendor-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vendor-view.component.html'
})
export class VendorViewComponent implements OnInit {
  vendor: Vendors | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vendorsService: VendorsService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadVendor(id);
    }
  }

  loadVendor(id: string): void {
    this.loading = true;
    this.error = '';
    this.vendorsService.getVendor(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.vendor = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load vendor details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/vendors']);
  }

  toggleSuspensionStatus(): void {
    if (!this.vendor || !this.vendor.id) return;
    const newState = !this.vendor.isSuspended;
    const action = newState ? 'suspend' : 'unsuspend';
    if (confirm(`Are you sure you want to ${action} this vendor?`)) {
      this.vendorsService.updateSuspensionStatus(this.vendor.id, newState).subscribe({
        next: () => {
          this.zone.run(() => {
            if (this.vendor) {
              this.vendor.isSuspended = newState;
            }
            this.toastr.success(`Vendor ${action}ed successfully`);
            this.cdr.markForCheck();
          });
        },
        error: (err) => {
          this.zone.run(() => {
            console.error(err);
            this.toastr.error(`Failed to ${action} vendor`);
          });
        }
      });
    }
  }

  deleteVendor(): void {
    if (this.vendor?.id && confirm('Are you sure you want to delete this vendor?')) {
      this.vendorsService.deleteVendor(this.vendor.id).subscribe({
        next: () => {
          this.zone.run(() => {
            this.toastr.success('Vendor deleted successfully');
            this.router.navigate(['/page/vendors']);
          });
        },
        error: (err) => {
          this.zone.run(() => {
            console.error(err);
            this.toastr.error('Failed to delete vendor');
          });
        }
      });
    }
  }
}
