import { Component, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PricingplanService } from '../../services/pricingplan.service';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-price-plan-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './price-plan-create.component.html'
})
export class PricePlanCreateComponent {
  planData = {
    name: '',
    description: [] as string[],
    price: 0,
    durationDays: 30,
    isActive: true,
    type: 'basic',
    paystackPlanCode: ''
  };
  
  featureInput = '';
  submitting = false;

  constructor(
    private router: Router,
    private pricingplanService: PricingplanService,
    private toastr: ToastrService,
    private zone: NgZone
  ) {}

  goBack(): void {
    this.router.navigate(['/page/price-plans']);
  }

  addFeature(): void {
    if (this.featureInput.trim()) {
      this.planData.description.push(this.featureInput.trim());
      this.featureInput = '';
    }
  }

  removeFeature(index: number): void {
    this.planData.description.splice(index, 1);
  }

  savePlan(): void {
    this.submitting = true;
    this.pricingplanService.create(this.planData as any).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Price plan created successfully');
          this.router.navigate(['/page/price-plans']);
          this.submitting = false;
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          this.toastr.error(err.message || 'Failed to create price plan');
          this.submitting = false;
        });
      }
    });
  }
}
