export interface ProductDTO {
  name: string;
  description: string;
  basePrice: number;
  primaryCategoryId: string;
  secondaryCategoryIds: string[];
  isActive: boolean;
  stock: number;
  imageUrl: string;
}