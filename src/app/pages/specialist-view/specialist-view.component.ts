import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { SpecialistService } from '../../services/specialist.service';
import { specialistModel } from '../../models/specialistModel';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-specialist-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './specialist-view.component.html'
})
export class SpecialistViewComponent implements OnInit {
  specialist: specialistModel | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private specialistService: SpecialistService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadSpecialist(id);
    }
  }

  loadSpecialist(id: string): void {
    this.loading = true;
    this.error = '';
    this.specialistService.getspecialist(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.specialist = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load specialist details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/specialists']);
  }

  toggleSuspensionStatus(): void {
    if (!this.specialist || !this.specialist.id) return;
    const newState = !this.specialist.isSuspended;
    const action = newState ? 'suspend' : 'unsuspend';
    if (confirm(`Are you sure you want to ${action} this specialist?`)) {
      this.specialistService.updateSuspensionStatus(this.specialist.id, newState).subscribe({
        next: () => {
          this.zone.run(() => {
            if (this.specialist) {
              this.specialist.isSuspended = newState;
            }
            this.toastr.success(`Specialist ${action}ed successfully`);
            this.cdr.markForCheck();
          });
        },
        error: (err) => {
          this.zone.run(() => {
            console.error(err);
            this.toastr.error(`Failed to ${action} specialist`);
          });
        }
      });
    }
  }

  deleteSpecialist(): void {
    if (this.specialist?.id && confirm('Are you sure you want to delete this specialist?')) {
      this.specialistService.deletespecialist(this.specialist.id).subscribe({
        next: () => {
          this.zone.run(() => {
            this.toastr.success('Specialist deleted successfully');
            this.router.navigate(['/page/specialists']);
          });
        },
        error: (err) => {
          this.zone.run(() => {
            console.error(err);
            this.toastr.error('Failed to delete specialist');
          });
        }
      });
    }
  }
}
