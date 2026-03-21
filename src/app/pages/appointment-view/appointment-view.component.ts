import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AppointmentService } from '../../services/appointment.service';
import { appointmentModel } from '../../models/appointment';

@Component({
  selector: 'app-appointment-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointment-view.component.html'
})
export class AppointmentViewComponent implements OnInit {
  appointment: appointmentModel | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appointmentService: AppointmentService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadAppointment(id);
    }
  }

  loadAppointment(id: string): void {
    this.loading = true;
    this.error = '';
    this.appointmentService.getAppointment(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.appointment = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load appointment details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/appointments']);
  }
}
