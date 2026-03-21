import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletService } from '../../services/wallet.service';
import { Wallet, Transaction } from '../../models/wallet.model';

@Component({
  selector: 'app-org-wallet-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './org-wallet-view.component.html'
})
export class OrgWalletViewComponent implements OnInit {
  wallet: Wallet | null = null;
  transactions: Transaction[] = [];
  loading = false;
  error = '';

  constructor(
    private walletService: WalletService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadWallet();
  }

  loadWallet(): void {
    this.loading = true;
    this.error = '';

    this.walletService.getOrganizationWallet().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.wallet = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load wallet';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });

    this.walletService.getOrganizationTransactions().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.transactions = data.resultData || data || [];
          this.cdr.markForCheck();
        });
      },
      error: (err) => console.error(err)
    });
  }
}
