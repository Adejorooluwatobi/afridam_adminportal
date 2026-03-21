export class Product {
  id!: string;
  name: string = '';
  slug: string = '';
  descriptions: string = '';
  basePrice!: number;
  imageUrl?: string;
  primaryCategory?: {
    id: string;
    name: string;
  } | null;

  secondaryCategories?: {
    id: string;
    name: string;
  }[];
  isActive: boolean = false;
  stock: number | undefined;
  averageRating?: number;
  createdAt!: Date;
  updatedAt!: Date;
  vendorId!: string;
}

