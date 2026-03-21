import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';
  
  totalProducts = 0;
  totalValue = 0;
  lowStock = 0;
  outOfStock = 0;

  statusMap: { [key: string]: string } = {
    'active': 'sp-active',
    'inactive': 'sp-inactive'
  };

  constructor(
    private router: Router,
    private productService: ProductService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';
    this.productService.getProducts().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.products = data.resultData || data || [];
          this.calculateStats();
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load products';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  calculateStats() {
    this.totalProducts = this.products.length;
    this.totalValue = 0;
    this.lowStock = 0;
    this.outOfStock = 0;

    for (const p of this.products) {
      const stock = p.stock || 0;
      const price = p.basePrice || 0;
      
      this.totalValue += (stock * price);
      
      if (stock === 0) {
        this.outOfStock++;
      } else if (stock < 5) { // Assuming < 5 is low stock
        this.lowStock++;
      }
    }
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
