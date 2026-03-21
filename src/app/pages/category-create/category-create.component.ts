import { Component, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { ToastrService } from '../../services/toastr.service';

@Component({
  selector: 'app-category-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category-create.component.html'
})
export class CategoryCreateComponent {
  categoryData = {
    name: '',
    slug: '',
    description: '',
    isActive: true,
    parentId: ''
  };
  
  submitting = false;

  constructor(
    private router: Router,
    private categoryService: CategoryService,
    private toastr: ToastrService,
    private zone: NgZone
  ) {}

  goBack(): void {
    this.router.navigate(['/page/categories']);
  }

  saveCategory(): void {
    this.submitting = true;
    this.categoryService.create(this.categoryData as any).subscribe({
      next: () => {
        this.zone.run(() => {
          this.toastr.success('Category created successfully');
          this.router.navigate(['/page/categories']);
          this.submitting = false;
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          this.toastr.error(err.message || 'Failed to create category');
          this.submitting = false;
        });
      }
    });
  }
}
