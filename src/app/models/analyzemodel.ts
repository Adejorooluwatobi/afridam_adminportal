export class analyzeResultModel {
  id!: string;
  userId?: string;
  imageUrl?: string;
  description?: string;
  status?: string ;
  predictions!: Record<string, number>;
  createdAt!: string;
}