import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { WebhookLog } from '../../models/admin.model';

@Component({
  selector: 'app-webhook-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './webhook-view.component.html'
})
export class WebhookViewComponent implements OnInit {
  log: WebhookLog | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadLog(id);
    }
  }

  loadLog(id: string): void {
    this.loading = true;
    this.error = '';
    this.adminService.getWebhookLogs().subscribe({
      next: (logs: WebhookLog[]) => {
        this.zone.run(() => {
          this.log = logs.find(l => l.id === id) || null;
          if (!this.log) this.error = 'Log not found';
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load log details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/webhooks']);
  }
}
