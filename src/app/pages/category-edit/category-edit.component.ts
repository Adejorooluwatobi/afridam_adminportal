import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { CategoryModel } from '../../models/category';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-category-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category-edit.component.html'
})
export class CategoryEditComponent implements OnInit {
  category: CategoryModel | null = null;
  loading = false;
  submitting = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCategory(id);
    }
  }

  loadCategory(id: string): void {
    this.loading = true;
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
          this.toastr.error('Failed to load category details');
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/page/categories']);
  }

  updateCategory(): void {
    if (!this.category) return;
    this.submitting = true;
    this.categoryService.update(this.category as any, this.category.id).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Category updated successfully');
          this.router.navigate(['/page/categories']);
          this.submitting = false;
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          this.toastr.error(err.message || 'Failed to update category');
          this.submitting = false;
        });
      }
    });
  }
}
