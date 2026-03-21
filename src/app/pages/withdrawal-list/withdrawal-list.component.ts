import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WithdrawalService } from '../../services/withdrawal.service';
import { WithdrawalRequest } from '../../models/wallet.model';

@Component({
  selector: 'app-withdrawal-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './withdrawal-list.component.html'
})
export class WithdrawalListComponent implements OnInit {
  withdrawals: WithdrawalRequest[] = [];
  loading = false;
  error = '';

  statusMap: { [key: string]: string } = {
    'APPROVED': 'sp-active',
    'PAID': 'sp-active',
    'PENDING': 'sp-pending',
    'REJECTED': 'sp-inactive'
  };

  constructor(
    private router: Router,
    private withdrawalService: WithdrawalService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadWithdrawals();
  }

  loadWithdrawals(): void {
    this.loading = true;
    this.error = '';
    this.withdrawalService.getPendingWithdrawals().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.withdrawals = data.resultData || data || [];
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load withdrawals';
          this.loading = false;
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
