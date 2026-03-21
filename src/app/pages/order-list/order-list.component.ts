import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-list.component.html'
})
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  loading = false;
  error = '';

  statusMap: { [key: string]: string } = {
    'DELIVERED': 'sp-active',
    'SHIPPED': 'sp-pending',
    'PENDING': 'sp-pending',
    'CANCELLED': 'sp-inactive',
    'PROCESSING': 'sp-pending'
  };

  constructor(
    private router: Router,
    private orderService: OrderService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.error = '';
    this.orderService.getOrders().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.orders = data.resultData || data || [];
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load orders';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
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
