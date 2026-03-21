import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PricingplanService } from '../../services/pricingplan.service';
import { PricingplanModel } from '../../models/PricingPlan';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-price-plan-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './price-plan-view.component.html'
})
export class PricePlanViewComponent implements OnInit {
  planId: string | null = null;
  plan: PricingplanModel | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private pricingService: PricingplanService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.planId = this.route.snapshot.paramMap.get('id');
    if (this.planId) {
      this.loadPlan(this.planId);
    }
  }

  loadPlan(id: string): void {
    this.loading = true;
    this.error = '';
    this.pricingService.get(id).subscribe({
      next: (res: any) => {
        this.zone.run(() => {
          this.plan = res.resultData || res;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load plan details.';
          this.loading = false;
          this.toastr.error('Error loading plan');
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/price-plans']);
  }

  editPlan(): void {
    if (this.plan) {
      this.router.navigate(['/page/price-plans', this.plan.id, 'edit']);
    }
  }
}
