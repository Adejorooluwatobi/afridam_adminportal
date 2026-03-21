import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { CategoryModel } from '../../models/category';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-list.component.html'
})
export class CategoryListComponent implements OnInit {
  categories: CategoryModel[] = [];
  loading = false;
  error = '';

  constructor(
    private router: Router,
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.error = '';
    this.categoryService.list().subscribe({
      next: (data: any) => {
        this.zone.run(() => {
          this.categories = data.resultData || data || [];
          this.loading = false;
          this.cdr.markForCheck();
        });
      },
      error: (err: any) => {
        this.zone.run(() => {
          console.error(err);
          this.error = 'Failed to load categories';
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
