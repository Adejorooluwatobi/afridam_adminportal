import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ClientService } from '../../services/client.service';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  totalClients = 0;
  activeClients = 0;
  recentClients: any[] = [];
  topProducts: any[] = [];
  
  loading = true;

  constructor(
    private clientService: ClientService,
    private productService: ProductService,
    private orderService: OrderService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    public router: Router
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    
    // Load Clients
    this.clientService.list().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          const users = data.resultData || data || [];
          this.totalClients = users.length;
          this.activeClients = users.filter((u:any) => u.isActive && !u.isSuspended).length;
          this.recentClients = users.slice(0, 5);
          this.cdr.markForCheck();
        });
      }
    });

    // Load Products
    this.productService.getProducts().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          const products = data.resultData || data || [];
          this.topProducts = products.slice(0, 5);
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  getInitials(firstName: string, lastName: string): string {
    return ((firstName?.[0] || '') + (lastName?.[0] || '')).toUpperCase() || 'U';
  }
}
