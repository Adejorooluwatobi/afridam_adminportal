import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SpecialistService } from '../../services/specialist.service';
import { specialistModel } from '../../models/specialistModel';

@Component({
  selector: 'app-specialist-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './specialist-list.component.html'
})
export class SpecialistListComponent implements OnInit {
  specialists: specialistModel[] = [];
  loading = false;
  error = '';
  
  totalSpecialists = 0;
  activeSpecialists = 0;
  inactiveSpecialists = 0;

  statusMap: { [key: string]: string } = {
    'approved': 'sp-active',
    'pending': 'sp-pending',
    'rejected': 'sp-inactive'
  };

  constructor(
    private router: Router,
    private specialistService: SpecialistService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadSpecialists();
  }

  loadSpecialists(): void {
    this.loading = true;
    this.error = '';
    this.specialistService.getspecialists().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.specialists = data.resultData || data || [];
          this.calculateStats();
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load specialists';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  calculateStats() {
    this.totalSpecialists = this.specialists.length;
    this.activeSpecialists = this.specialists.filter(s => s.isActive && !s.isSuspended).length;
    this.inactiveSpecialists = this.specialists.filter(s => !s.isActive || s.isSuspended).length;
  }

  getInitials(firstName: string, lastName: string): string {
    return ((firstName?.[0] || '') + (lastName?.[0] || '')).toUpperCase() || 'S';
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
