import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order';

@Component({
  selector: 'app-order-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-view.component.html'
})
export class OrderViewComponent implements OnInit {
  order: Order | null = null;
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
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadOrder(id);
    }
  }

  loadOrder(id: string): void {
    this.loading = true;
    this.error = '';
    this.orderService.getOrder(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.order = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load order details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/orders']);
  }
}
