export class CategoryModel {
  id: string;
  name: string;
  slug: string;
  parentId?: string | null;
  parentName?: string | null;
  description?: string | null;
  children?: CategoryModel[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: Partial<CategoryModel> = {}) {
    this.id = data.id || '';
    this.name = data.name || '';
    this.slug = data.slug || '';
    this.parentId = data.parentId ?? null;
    this.parentName = data.parentName ?? null;
    this.description = data.description ?? null;
    this.children = data.children?.map(child => new CategoryModel(child)) || [];
    this.isActive = data.isActive ?? true;
    this.createdAt = data.createdAt ? new Date(data.createdAt) : new Date();
    this.updatedAt = data.updatedAt ? new Date(data.updatedAt) : new Date();
  }
}