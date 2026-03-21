import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AnalyzeResultService } from '../../services/analyze-result.service';
import { ClientService } from '../../services/client.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-scan-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scan-list.component.html'
})
export class ScanListComponent implements OnInit {
  scans: any[] = [];
  filteredScans: any[] = [];
  loading = false;
  error = '';

  statusMap: { [key: string]: string } = {
    'completed': 'sp-active',
    'pending': 'sp-pending',
    'failed': 'sp-inactive',
    'success': 'sp-active',
    'fail': 'sp-inactive'
  };

  constructor(
    private router: Router,
    private analyzeService: AnalyzeResultService,
    private clientService: ClientService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadResults();
  }

  loadResults(): void {
    this.loading = true;
    this.error = '';
    forkJoin({
      scans: this.analyzeService.getAll(),
      clients: this.clientService.list()
    }).subscribe({
      next: (res: any) => {
        this.zone.run(() => {
          const clients = res.clients.resultData || res.clients || [];
          const rawScans = res.scans.resultData || res.scans || [];
          this.scans = rawScans.map((scan: any) => {
            const client = clients.find((c: any) => c.id === scan.userId);
            return {
              ...scan,
              ownerName: client ? `${client.firstName} ${client.lastName}` : 'Unknown'
            };
          }).sort((a: any, b: any) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
          
          this.filteredScans = [...this.scans];
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load scans';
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
