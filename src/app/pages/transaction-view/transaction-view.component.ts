import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TransactionService } from '../../services/transaction.service';
import { GlobalTransaction } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transaction-view.component.html'
})
export class TransactionViewComponent implements OnInit {
  transaction: GlobalTransaction | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private transactionService: TransactionService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTransaction(id);
    }
  }

  loadTransaction(id: string): void {
    this.loading = true;
    this.error = '';
    this.transactionService.getTransactionById(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.transaction = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load transaction details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/transactions']);
  }
}
