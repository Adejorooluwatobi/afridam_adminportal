import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AnalyzeResultService } from '../../services/analyze-result.service';

@Component({
  selector: 'app-scan-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scan-view.component.html'
})
export class ScanViewComponent implements OnInit {
  scanId: string | null = null;
  scan: any | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private analyzeService: AnalyzeResultService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.scanId = this.route.snapshot.paramMap.get('id');
    if (this.scanId) {
      this.loadScan(this.scanId);
    }
  }

  loadScan(id: string): void {
    this.loading = true;
    this.error = '';
    this.analyzeService.getScanById(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.scan = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load scan details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/scans']);
  }
}
