import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './records.component.html'
})
export class RecordsComponent {
  recs = [
    { id: '#4821', name: 'Customer Contract', client: 'Acme Corp', owner: 'Alex M.', date: 'Mar 10', status: 'active' },
    { id: '#INV-0093', name: 'Invoice', client: 'Wayne Ent.', owner: 'Sara K.', date: 'Mar 8', status: 'pending' },
    { id: '#ST-209', name: 'Support Ticket', client: 'Stark Ind.', owner: 'Jake D.', date: 'Mar 7', status: 'pending' },
    { id: '#U-5512', name: 'User Onboarding', client: 'Oscorp', owner: 'Priya N.', date: 'Mar 5', status: 'active' },
    { id: '#R-881', name: 'Server Report', client: 'Internal', owner: 'Alex M.', date: 'Mar 3', status: 'inactive' },
    { id: '#LD-017', name: 'Legal Document', client: 'LexCorp', owner: 'Sara K.', date: 'Feb 28', status: 'active' },
    { id: '#4720', name: 'Customer Contract', client: 'Umbrella Co.', owner: 'Jake D.', date: 'Feb 25', status: 'active' },
    { id: '#INV-0088', name: 'Invoice', client: 'Initech', owner: 'Priya N.', date: 'Feb 20', status: 'inactive' },
    { id: '#ST-195', name: 'Support Ticket', client: 'Hooli', owner: 'Alex M.', date: 'Feb 18', status: 'pending' },
    { id: '#U-5490', name: 'User Onboarding', client: 'Pied Piper', owner: 'Sara K.', date: 'Feb 15', status: 'active' },
  ];

  statusMap: any = { active: 'sp-active', pending: 'sp-pending', inactive: 'sp-inactive' };
  statusLabel: any = { active: 'Active', pending: 'Pending', inactive: 'Archived' };

  constructor(private router: Router) {}

  getInitials(name: string) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase();
  }

  navigate(page: string) {
    this.router.navigate(['/' + page]);
  }

  stopPropagation(event: Event) {
    event.stopPropagation();
  }
}
