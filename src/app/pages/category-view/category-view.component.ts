import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { CategoryModel } from '../../models/category';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-category-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-view.component.html'
})
export class CategoryViewComponent implements OnInit {
  category: CategoryModel | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCategory(id);
    }
  }

  loadCategory(id: string): void {
    this.loading = true;
    this.error = '';
    this.categoryService.get(id).subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.category = data.resultData || data;
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load category details';
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/categories']);
  }

  editCategory(): void {
    if (this.category?.id) {
      this.router.navigate(['/page/categories', this.category.id, 'edit']);
    }
  }

  toggleActiveStatus(): void {
    if (!this.category || !this.category.id) return;
    const newState = !this.category.isActive;
    const action = newState ? 'activate' : 'suspend';
    if (confirm(`Are you sure you want to ${action} this category?`)) {
      const payload: any = { isActive: newState };
      this.categoryService.update(payload, this.category.id).subscribe({
        next: () => {
          this.zone.run(() => {
            if (this.category) {
              this.category.isActive = newState;
            }
            this.toastr.success(`Category ${action}d successfully`);
            this.cdr.markForCheck();
          });
        },
        error: (err) => {
          this.zone.run(() => {
            console.error(err);
            this.toastr.error(`Failed to ${action} category`);
          });
        }
      });
    }
  }

  deleteCategory(): void {
    if (this.category?.id && confirm('Are you sure you want to delete this category?')) {
      this.categoryService.delete(this.category.id).subscribe({
        next: () => {
          this.zone.run(() => {
            this.toastr.success('Category deleted successfully');
            this.router.navigate(['/page/categories']);
          });
        },
        error: (err) => {
          this.zone.run(() => {
            console.error(err);
            this.toastr.error('Failed to delete category');
          });
        }
      });
    }
  }
}
