import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PricingplanService } from '../../services/pricingplan.service';
import { PricingplanModel } from '../../models/PricingPlan';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-price-plan-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './price-plan-edit.component.html'
})
export class PricePlanEditComponent implements OnInit {
  plan: PricingplanModel | null = null;
  loading = false;
  submitting = false;
  featureInput = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pricingplanService: PricingplanService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadPlan(id);
    }
  }

  loadPlan(id: string): void {
    this.loading = true;
    this.pricingplanService.get(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.plan = data.resultData || data;
          if (this.plan && !this.plan.description) {
            this.plan.description = [];
          }
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.toastr.error('Failed to load plan details');
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/price-plans']);
  }

  addFeature(): void {
    if (this.plan && this.featureInput.trim()) {
      if (!this.plan.description) this.plan.description = [];
      (this.plan.description as string[]).push(this.featureInput.trim());
      this.featureInput = '';
    }
  }

  removeFeature(index: number): void {
    if (this.plan && this.plan.description) {
      (this.plan.description as string[]).splice(index, 1);
    }
  }

  updatePlan(): void {
    if (!this.plan) return;
    this.submitting = true;
    this.pricingplanService.update(this.plan as any, this.plan.id).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Price plan updated successfully');
          this.router.navigate(['/page/price-plans']);
          this.submitting = false;
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          this.toastr.error(err.message || 'Failed to update plan');
          this.submitting = false;
        });
      }
    });
  }
}
