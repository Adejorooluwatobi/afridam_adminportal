import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-product-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-view.component.html'
})
export class ProductViewComponent implements OnInit {
  product: Product | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(id);
    }
  }

  loadProduct(id: string): void {
    this.loading = true;
    this.error = '';
    this.productService.getProduct(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.product = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load product';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/products']);
  }

  toggleActiveStatus(): void {
    if (!this.product || !this.product.id) return;
    const newState = !this.product.isActive;
    const action = newState ? 'activate' : 'suspend';
    if (confirm(`Are you sure you want to ${action} this product?`)) {
      const payload: any = { isActive: newState };
      this.productService.updateProduct(payload, this.product.id).subscribe({
        next: () => {
          this.zone.run(() => {
            if (this.product) {
              this.product.isActive = newState;
            }
            this.toastr.success(`Product ${action}d successfully`);
            this.cdr.markForCheck();
          });
        },
        error: (err) => {
          this.zone.run(() => {
            console.error(err);
            this.toastr.error(`Failed to ${action} product`);
          });
        }
      });
    }
  }

  deleteProduct(): void {
    if (this.product?.id && confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(this.product.id).subscribe({
        next: () => {
          this.zone.run(() => {
            this.toastr.success('Product deleted successfully');
            this.router.navigate(['/page/products']);
          });
        },
        error: (err) => {
          this.zone.run(() => {
            console.error(err);
            this.toastr.error('Failed to delete product');
          });
        }
      });
    }
  }
}
