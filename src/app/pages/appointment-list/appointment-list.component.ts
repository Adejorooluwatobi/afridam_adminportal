import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../services/appointment.service';
import { appointmentModel } from '../../models/appointment';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.css'
})
export class AppointmentListComponent implements OnInit {
  appointments: appointmentModel[] = [];
  filteredAppointments: appointmentModel[] = [];
  searchTerm: string = '';
  selectedStatus: string = 'all';
  loading = false;
  error = '';

  constructor(
    public router: Router,
    private appointmentService: AppointmentService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.loading = true;
    this.error = '';
    this.appointmentService.getAllAppointments().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.appointments = data.resultData || data || [];
          this.filterAppointments();
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load appointments';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  getPendingAppointmentsCount(): number {
    return this.filteredAppointments.filter(app => app.status?.toLowerCase() === 'pending').length;
  }
  
  filterAppointments(): void {
    let tempAppointments = this.appointments;

    // Filter by search term
    if (this.searchTerm) {
      tempAppointments = tempAppointments.filter(app =>
        app.id.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        app.userId.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        app.specialty?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        app.status.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (this.selectedStatus !== 'all') {
      tempAppointments = tempAppointments.filter(app => app.status.toLowerCase() === this.selectedStatus.toLowerCase());
    }

    this.filteredAppointments = tempAppointments;
  }
  
  assignSpecialist(appointmentId: string): void {
    if (appointmentId) {
      this.router.navigate(['/page/appointments', appointmentId]);
    }
  }
}
