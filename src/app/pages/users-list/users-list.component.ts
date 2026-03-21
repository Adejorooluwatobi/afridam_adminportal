import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ClientService } from '../../services/client.service';
import { Client } from '../../models/client.model';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-list.component.html'
})
export class UsersListComponent implements OnInit {
  users: Client[] = [];
  filteredUsers: Client[] = [];
  searchTerm: string = '';
  selectedStatus: string = 'all';
  loading = false;
  error = '';
  
  totalClients = 0;
  activeClients = 0;
  inactiveClients = 0;

  constructor(
    private router: Router,
    private clientService: ClientService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = '';
    this.clientService.list().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          if (data && data.resultData && Array.isArray(data.resultData)) {
            this.users = data.resultData;
          } else if (Array.isArray(data)) {
            this.users = data;
          } else if (data && typeof data === 'object') {
            const possibleArray = Object.values(data).find(v => Array.isArray(v)) as Client[];
            this.users = possibleArray || [];
          } else {
            this.users = [];
          }
          this.calculateStats();
          this.applyFilters();
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error('Error loading users:', err);
          this.error = 'Failed to load users. Please try again later.';
          this.loading = false;
          this.toastr.error('Error loading users');
          this.cdr.markForCheck();
        });
      }
    });
  }

  calculateStats() {
    this.totalClients = this.users.length;
    this.activeClients = this.users.filter(u => u.isActive && !u.isSuspended).length;
    this.inactiveClients = this.users.filter(u => !u.isActive || u.isSuspended).length;
  }

  applyFilters(): void {
    this.filteredUsers = this.users.filter(user => {
      const searchStr = (user.firstName + ' ' + user.lastName + ' ' + user.email + ' ' + user.phoneNo).toLowerCase();
      const matchesSearch = searchStr.includes(this.searchTerm.toLowerCase());
      
      let matchesStatus = true;
      if (this.selectedStatus === 'active') matchesStatus = user.isActive && !user.isSuspended;
      else if (this.selectedStatus === 'inactive') matchesStatus = !user.isActive;
      else if (this.selectedStatus === 'suspended') matchesStatus = user.isSuspended;
      
      return matchesSearch && matchesStatus;
    });
  }

  onSearch(event: any): void {
    this.searchTerm = event.target.value;
    this.applyFilters();
  }

  onStatusFilter(status: string): void {
    this.selectedStatus = status;
    this.applyFilters();
  }

  toggleSuspension(user: Client, event: Event): void {
    event.stopPropagation();
    const newState = !user.isSuspended;
    const action = newState ? 'suspend' : 'unsuspend';
    if (confirm(`Are you sure you want to ${action} this user?`)) {
      this.clientService.updateSuspensionStatus(user.id, newState).subscribe({
        next: () => {
          user.isSuspended = newState;
          this.applyFilters();
          this.toastr.success(`User ${action}ed successfully`);
        },
        error: (err) => {
          console.error(err);
          this.toastr.error(`Failed to ${action} user`);
        }
      });
    }
  }

  deleteUser(user: Client, event: Event): void {
    event.stopPropagation();
    if (confirm('Are you sure you want to delete this user?')) {
      this.clientService.deleteClient(user.id).subscribe({
        next: () => {
          this.users = this.users.filter(u => u.id !== user.id);
          this.applyFilters();
          this.toastr.success('User deleted successfully');
        },
        error: (err) => {
          console.error(err);
          this.toastr.error('Failed to delete user');
        }
      });
    }
  }

  getInitials(firstName: string, lastName: string): string {
    return ((firstName?.[0] || '') + (lastName?.[0] || '')).toUpperCase() || 'U';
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
