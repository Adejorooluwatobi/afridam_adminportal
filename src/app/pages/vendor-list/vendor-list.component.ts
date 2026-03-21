import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VendorsService } from '../../services/vendors.service';
import { Vendors } from '../../models/vendor';

@Component({
  selector: 'app-vendor-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vendor-list.component.html'
})
export class VendorListComponent implements OnInit {
  vendors: Vendors[] = [];
  loading = false;
  error = '';
  
  totalVendors = 0;
  activeVendors = 0;
  inactiveVendors = 0;

  statusMap: { [key: string]: string } = {
    'approved': 'sp-active',
    'pending': 'sp-pending',
    'rejected': 'sp-inactive'
  };

  constructor(
    private router: Router,
    private vendorsService: VendorsService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadVendors();
  }

  loadVendors(): void {
    this.loading = true;
    this.error = '';
    this.vendorsService.getVendors().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.vendors = data.resultData || data || [];
          this.calculateStats();
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load vendors';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  calculateStats() {
    this.totalVendors = this.vendors.length;
    this.activeVendors = this.vendors.filter(v => v.isActive && !v.isSuspended).length;
    this.inactiveVendors = this.vendors.filter(v => !v.isActive || v.isSuspended).length;
  }

  getInitials(name: string): string {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'V';
  }

  navigate(path: string, id?: string): void {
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
