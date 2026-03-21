import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule, PercentPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AnalyzeResultService } from '../../services/analyze-result.service';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-scan-view',
  standalone: true,
  imports: [CommonModule, FormsModule, PercentPipe],
  templateUrl: './scan-view.component.html',
  styles: [`
    .prediction-row { display:flex; gap: 10px; margin-bottom: 8px; align-items: center; }
  `]
})
export class ScanViewComponent implements OnInit {
  scanId!: string;
  scan: any = null;
  busy = false;

  isEditing = false;
  editScanData: any = {
    description: '',
    status: '',
    predictions: {}
  };
  editPredictionsArray: {key: string, value: number}[] = [];

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private analyzeResultService: AnalyzeResultService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.scanId = this.route.snapshot.paramMap.get('id') as string;
    if (this.scanId) {
      this.getScanDetails();
    }
  }

  getScanDetails() {
    this.busy = true;
    this.analyzeResultService.getScanById(this.scanId).subscribe({
      next: (res: any) => {
        this.zone.run(() => {
          this.scan = res.resultData || res;
          this.busy = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.toastr.error('Failed to load scan details.');
          this.busy = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  getStatusClass(status: string): string {
    if (!status) return 'sp sp-pending';
    const s = status.toLowerCase();
    if (s === 'success') return 'sp sp-active';
    if (s === 'fail') return 'sp sp-inactive';
    return 'sp sp-pending';
  }

  getPredictionKeys(obj: any): string[] {
    if (!obj) return [];
    return Object.keys(obj);
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
    if (this.isEditing) {
      this.editScanData = {
        description: this.scan?.description || '',
        status: this.scan?.status || 'pending',
        predictions: { ...(this.scan?.predictions || {}) }
      };
      // Map predictions object to array for easy editing
      this.editPredictionsArray = Object.keys(this.editScanData.predictions).map(k => ({
        key: k,
        value: this.editScanData.predictions[k]
      }));
    }
  }

  addPrediction() {
    this.editPredictionsArray.push({ key: '', value: 0 });
  }

  removePrediction(index: number) {
    this.editPredictionsArray.splice(index, 1);
  }

  saveChanges() {
    if (!this.editScanData.description?.trim()) {
      this.toastr.warning('Description cannot be empty');
      return;
    }

    // Convert array back to object
    const finalPredictions: any = {};
    for (const p of this.editPredictionsArray) {
      if (p.key && p.key.trim() !== '') {
        finalPredictions[p.key.trim()] = Number(p.value);
      }
    }

    this.busy = true;
    this.analyzeResultService.updateScan(this.scanId, {
      description: this.editScanData.description,
      status: this.editScanData.status,
      predictions: finalPredictions
    } as any).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Scan updated successfully!');
          this.isEditing = false;
          this.getScanDetails();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.toastr.error('Failed to update scan');
          this.busy = false;
        });
      }
    });
  }
}
