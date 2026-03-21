import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientService } from '../../services/client.service';
import { Client } from '../../models/client.model';
import { ToastrService } from '../../services/toastr.service';
import { SubscriptionService } from '../../services/subscription.service';
import { PricingplanService } from '../../services/pricingplan.service';
import { AnalyzeResultService } from '../../services/analyze-result.service';
import { PricingplanModel } from '../../models/PricingPlan';
import { analyzeResultModel } from '../../models/analyzemodel';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent implements OnInit {
  user: Client | null = null;
  loading = false;
  error = '';
  submitting = false;
  showGrantModal = false;
  grantTab: 'plan' | 'sessions' = 'plan';

  pricingPlans: PricingplanModel[] = [];
  analyzeResults: analyzeResultModel[] = [];
  selectedResult: analyzeResultModel | null = null;

  subscriptionForm: FormGroup;
  grantSessionsForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService,
    private toastr: ToastrService,
    private subscriptionService: SubscriptionService,
    private pricingService: PricingplanService,
    private analyzeService: AnalyzeResultService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {
    this.subscriptionForm = this.fb.group({
      planId: ['', Validators.required],
    });

    this.grantSessionsForm = this.fb.group({
      sessions: [1, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadUser(id);
      this.loadPricingPlans();
      this.loadAnalyzeResults(id);
    } else {
      this.error = 'User ID not found';
    }
  }

  loadUser(id: string): void {
    this.loading = true;
    this.error = '';
    this.clientService.get(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.user = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error('Error loading user profile:', err);
          this.error = 'Failed to load user profile. Please try again later.';
          this.loading = false;
          this.toastr.error('Error loading user details');
          this.cdr.markForCheck();
        });
      }
    });
  }

  loadPricingPlans(): void {
    console.log('Loading pricing plans...');
    this.pricingService.list().subscribe({
      next: (res: any) => {
        console.log('Pricing plans received:', res);
        this.pricingPlans = res.resultData || res;
        if (!Array.isArray(this.pricingPlans)) {
           this.pricingPlans = [];
        }
      },
      error: (err) => console.error('Error fetching plans', err)
    });
  }

  loadAnalyzeResults(userId: string): void {
    console.log('Loading analyzer results for user:', userId);
    this.analyzeService.getAnalyzeResultbyId(userId).subscribe({
      next: (res: any) => {
        console.log('Analyzer results received:', res);
        const data = res.resultData || res;
        this.analyzeResults = Array.isArray(data) ? data : (data ? [data] : []);
      },
      error: (err) => console.error('Error fetching analyze results', err)
    });
  }

  toggleActiveStatus(): void {
    if (!this.user) return;
    const newState = !this.user.isActive;
    const action = newState ? 'enable' : 'disable';
    if (confirm(`Are you sure you want to ${action} this user?`)) {
      this.clientService.updateActiveStatus(this.user.id, newState).subscribe({
        next: () => {
          this.user!.isActive = newState;
          this.toastr.success(`User ${action}d successfully`);
        },
        error: (err) => {
          console.error(err);
          this.toastr.error(`Failed to ${action} user`);
        }
      });
    }
  }

  toggleSuspensionStatus(): void {
    if (!this.user) return;
    const newState = !this.user.isSuspended;
    const action = newState ? 'suspend' : 'unsuspend';
    if (confirm(`Are you sure you want to ${action} this user?`)) {
      this.clientService.updateSuspensionStatus(this.user.id, newState).subscribe({
        next: () => {
          this.user!.isSuspended = newState;
          this.toastr.success(`User ${action}ed successfully`);
        },
        error: (err) => {
          console.error(err);
          this.toastr.error(`Failed to ${action} user`);
        }
      });
    }
  }

  deleteUser(): void {
    if (this.user && confirm('Are you sure you want to delete this user?')) {
      this.clientService.deleteClient(this.user.id).subscribe({
        next: () => {
          this.toastr.success('User deleted successfully');
          this.router.navigate(['/page/users']);
        },
        error: (err) => {
          console.error(err);
          this.toastr.error('Failed to delete user');
        }
      });
    }
  }

  grantPlan(): void {
    if (this.subscriptionForm.invalid || !this.user) return;
    this.submitting = true;
    const { planId } = this.subscriptionForm.value;

    this.subscriptionService.grantPlan(this.user.id, planId).subscribe({
      next: () => {
        this.submitting = false;
        this.toastr.success('Subscription granted successfully');
        this.loadUser(this.user!.id); // Reload to show updated plan
      },
      error: (err) => {
        this.submitting = false;
        this.toastr.error(err.message || 'Failed to grant subscription');
      },
    });
  }

  grantSessions(): void {
    if (this.grantSessionsForm.invalid || !this.user) return;
    this.submitting = true;
    const { sessions } = this.grantSessionsForm.value;

    this.subscriptionService.grantSessions(this.user.id, sessions).subscribe({
      next: () => {
        this.submitting = false;
        this.toastr.success('Sessions granted successfully');
        this.loadUser(this.user!.id);
      },
      error: (err) => {
        this.submitting = false;
        this.toastr.error(err.message || 'Failed to grant sessions');
      },
    });
  }

  toggleAutoRenew(): void {
    if (!this.user?.subscription) return;
    const subscriptionId = this.user.subscription.id;
    const currentStatus = this.user.subscription.autoRenew;
    const action = currentStatus ? 'stop' : 'start';

    if (confirm(`Are you sure you want to ${action} auto-renewal for this subscription?`)) {
      this.submitting = true;
      this.subscriptionService.toggleAutoRenew(subscriptionId).subscribe({
        next: () => {
          this.submitting = false;
          if (this.user?.subscription) {
            this.user.subscription.autoRenew = !currentStatus;
          }
          this.toastr.success(`Auto-renewal ${action}ed successfully`);
        },
        error: (err) => {
          this.submitting = false;
          this.toastr.error(err.message || `Failed to ${action} auto-renewal`);
        }
      });
    }
  }

  getFullImageUrl(url: string | undefined): string {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return `${environment.apiUrl}${url}`;
  }

  setSelectedResult(result: analyzeResultModel): void {
    this.selectedResult = result;
  }

  formatPredictionKey(key: string): string {
    try {
      return key.replace(/[[\]'"]/g, '').trim();
    } catch (e) {
      return key;
    }
  }

  goBack(): void {
    this.router.navigate(['/page/users']);
  }

  getInitials(firstName: string, lastName: string): string {
    return ((firstName?.[0] || '') + (lastName?.[0] || '')).toUpperCase() || 'U';
  }
}
