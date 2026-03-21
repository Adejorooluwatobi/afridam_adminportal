import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client.service';
import { PricingplanService } from '../../services/pricingplan.service';
import { SubscriptionService } from '../../services/subscription.service';
import { Client as ClientModel } from '../../models/client.model';
import { PricingplanModel } from '../../models/PricingPlan';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-subscription-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './subscription-view.component.html'
})
export class SubscriptionViewComponent implements OnInit {
  users: ClientModel[] = [];
  plans: PricingplanModel[] = [];
  selectedUserId: string = '';
  selectedPlanId: string = '';
  sessionsToGrant: number = 0;
  loading = false;
  submitting = false;

  constructor(
    private clientService: ClientService,
    private pricingPlanService: PricingplanService,
    private subscriptionService: SubscriptionService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.clientService.list().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.users = data.resultData || data || [];
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });

    this.pricingPlanService.list().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.plans = data.resultData || data || [];
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => console.error(err)
    });
  }

  onGrantPlan(): void {
    if (!this.selectedUserId || !this.selectedPlanId) return;
    this.submitting = true;
    this.subscriptionService.grantPlan(this.selectedUserId, this.selectedPlanId).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Plan granted successfully');
          this.submitting = false;
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          this.toastr.error(err.message || 'Failed to grant plan');
          this.submitting = false;
        });
      }
    });
  }

  onGrantSessions(): void {
    if (!this.selectedUserId || this.sessionsToGrant <= 0) return;
    this.submitting = true;
    this.subscriptionService.grantSessions(this.selectedUserId, this.sessionsToGrant).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Sessions granted successfully');
          this.submitting = false;
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          this.toastr.error(err.message || 'Failed to grant sessions');
          this.submitting = false;
        });
      }
    });
  }
}
