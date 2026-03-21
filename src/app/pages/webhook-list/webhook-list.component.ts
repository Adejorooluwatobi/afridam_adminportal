import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { WebhookLog } from '../../models/admin.model';

@Component({
  selector: 'app-webhook-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './webhook-list.component.html'
})
export class WebhookListComponent implements OnInit {
  logs: WebhookLog[] = [];
  loading = false;
  error = '';

  statusMap: { [key: string]: string } = {
    'delivered': 'sp-active',
    'failed': 'sp-inactive',
    'pending': 'sp-pending'
  };

  constructor(
    private adminService: AdminService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.loading = true;
    this.error = '';
    this.adminService.getWebhookLogs().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.logs = data.resultData || data || [];
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load webhook logs';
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
