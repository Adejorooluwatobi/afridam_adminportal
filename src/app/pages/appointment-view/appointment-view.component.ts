import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../services/appointment.service';
import { SpecialistService } from '../../services/specialist.service';
import { ToastrService } from '../../services/toastr.service';
import { appointmentModel } from '../../models/appointment';
import { specialistModel } from '../../models/specialistModel';

@Component({
  selector: 'app-appointment-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-view.component.html',
  styleUrl: './appointment-view.component.css'
})
export class AppointmentViewComponent implements OnInit {
  appointmentId!: string;
  appointment: appointmentModel | null = null;
  specialists: specialistModel[] = [];
  selectedSpecialistIds: string[] = [];
  filteredSpecialists: specialistModel[] = [];
  searchTerm: string = '';
  selectedSpecialty: string = '';
  selectedStatus: string = 'ACTIVE';

  specialtyTypes: string[] = ['SKINCARE_CONSULTANT', 'REGISTERED_NURSE', 'MEDICAL_OFFICER', 'DERMATOLOGIST'];
  statusTypes: string[] = ['ACTIVE', 'SUSPENDED', 'PENDING'];
  busy: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appointmentService: AppointmentService,
    private specialistService: SpecialistService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.appointmentId = this.route.snapshot.paramMap.get('id') as string;
    if (this.appointmentId) {
      this.getAppointmentDetails();
    }
  }

  getAppointmentDetails(): void {
    this.busy = true;
    this.appointmentService.getAppointment(this.appointmentId).subscribe({
      next: (res: any) => {
        this.zone.run(() => {
          this.appointment = res.resultData || res;
          if (this.appointment?.specialty) {
            this.selectedSpecialty = this.appointment.specialty.toUpperCase();
          }
          this.fetchData();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.toastr.error('Failed to load appointment details.');
          this.busy = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  fetchData(): void {
    this.busy = true;
    let request$;
    
    // In old portal: used getspecialistsByType or getspecialistsByStatus. We will just get all and filter locally for robust standalone portability.
    request$ = this.specialistService.getspecialists();

    request$.subscribe({
      next: (res: any) => {
        this.zone.run(() => {
          if (res && res.resultData) {
            this.specialists = res.resultData;
          } else {
            this.specialists = res || [];
          }
          this.filterSpecialists();
          this.busy = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.busy = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  filterSpecialists(): void {
    const term = this.searchTerm ? this.searchTerm.toLowerCase() : '';
    const specialty = this.selectedSpecialty ? this.selectedSpecialty : '';

    this.filteredSpecialists = this.specialists.filter(s => {
      const name = s.specialistName || `${s.firstName || ''} ${s.lastName || ''}`;
      const matchesSearch = !term || (name.toLowerCase().includes(term) || s.email?.toLowerCase().includes(term));
      const matchesSpecialty = !specialty || s.type?.toUpperCase() === specialty;
      // Depending on mapping, ensure active specialists
      return matchesSearch && matchesSpecialty && !s.isSuspended;
    });
  }

  setSpecialtyFilter(type: string): void {
    if (this.selectedSpecialty === type) {
      this.selectedSpecialty = '';
    } else {
      this.selectedSpecialty = type;
    }
    this.filterSpecialists();
  }

  setStatusFilter(status: string): void {
    if (this.selectedStatus === status) {
      this.selectedStatus = '';
    } else {
      this.selectedStatus = status;
    }
    this.filterSpecialists();
  }

  selectAllSpecialists(): void {
    const filteredIds = this.filteredSpecialists.map(s => s.id);
    const allSelected = filteredIds.every(id => this.selectedSpecialistIds.includes(id));
    
    if (allSelected) {
      this.selectedSpecialistIds = this.selectedSpecialistIds.filter(id => !filteredIds.includes(id));
    } else {
      filteredIds.forEach(id => {
        if (!this.selectedSpecialistIds.includes(id)) {
          this.selectedSpecialistIds.push(id);
        }
      });
    }
  }

  toggleSpecialist(specialistId: string): void {
    const index = this.selectedSpecialistIds.indexOf(specialistId);
    if (index > -1) {
      this.selectedSpecialistIds.splice(index, 1);
    } else {
      this.selectedSpecialistIds.push(specialistId);
    }
  }

  isSpecialistSelected(specialistId: string): boolean {
    return this.selectedSpecialistIds.includes(specialistId);
  }

  assignSpecialists(): void {
    if (this.selectedSpecialistIds.length === 0) {
      this.toastr.warning('Please select at least one specialist.');
      return;
    }

    this.busy = true;
    this.appointmentService.assignSpecialistsToAppointment(this.appointmentId, this.selectedSpecialistIds).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Specialists assigned successfully!');
          this.router.navigate(['/page/appointments']);
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.toastr.error('Failed to assign specialists.');
          this.busy = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/appointments']);
  }
}
