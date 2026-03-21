import { Component, OnInit, ChangeDetectorRef, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WithdrawalService } from '../../services/withdrawal.service';
import { WithdrawalRequest } from '../../models/wallet.model';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-withdrawal-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './withdrawal-view.component.html'
})
export class WithdrawalViewComponent implements OnInit {
  private withdrawalService = inject(WithdrawalService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private cdr = inject(ChangeDetectorRef);
  private zone = inject(NgZone);

  withdrawal: WithdrawalRequest | null = null;
  loading = false;
  error = '';

  statusMap: { [key: string]: string } = {
    'APPROVED': 'sp-active',
    'PAID': 'sp-active',
    'PENDING': 'sp-pending',
    'REJECTED': 'sp-inactive'
  };

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadWithdrawal(id);
    }
  }

  loadWithdrawal(id: string): void {
    this.loading = true;
    this.error = '';
    this.withdrawalService.getWithdrawalById(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.withdrawal = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load withdrawal details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  approve(): void {
    if (!this.withdrawal) return;
    this.withdrawalService.approveWithdrawal(this.withdrawal.id).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Withdrawal approved');
          this.loadWithdrawal(this.withdrawal!.id);
        });
      },
      error: (err: any) => this.zone.run(() => this.toastr.error(err.message || 'Failed to approve'))
    });
  }

  reject(): void {
    if (!this.withdrawal) return;
    this.withdrawalService.rejectWithdrawal(this.withdrawal.id).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Withdrawal rejected');
          this.loadWithdrawal(this.withdrawal!.id);
        });
      },
      error: (err: any) => this.zone.run(() => this.toastr.error(err.message || 'Failed to reject'))
    });
  }

  markAsPaid(): void {
    if (!this.withdrawal) return;
    this.withdrawalService.markAsPaid(this.withdrawal.id).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Marked as paid');
          this.loadWithdrawal(this.withdrawal!.id);
        });
      },
      error: (err: any) => this.zone.run(() => this.toastr.error(err.message || 'Failed to mark as paid'))
    });
  }

  goBack(): void {
    this.router.navigate(['/page/withdrawals']);
  }
}
