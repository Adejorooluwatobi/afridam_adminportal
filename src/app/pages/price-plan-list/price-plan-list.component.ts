import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PricingplanService } from '../../services/pricingplan.service';
import { PricingplanModel } from '../../models/PricingPlan';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-price-plan-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './price-plan-list.component.html'
})
export class PricePlanListComponent implements OnInit {
  plans: PricingplanModel[] = [];
  loading = false;
  error = '';

  statusMap: { [key: string]: string } = {
    'active': 'sp-active',
    'inactive': 'sp-inactive'
  };

  constructor(
    private router: Router,
    private pricingService: PricingplanService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadPlans();
  }

  loadPlans(): void {
    this.loading = true;
    this.error = '';
    this.pricingService.list().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.plans = data.resultData || data || [];
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load pricing plans.';
          this.loading = false;
          this.toastr.error('Error loading plans');
          this.cdr.markForCheck();
        });
      }
    });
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
