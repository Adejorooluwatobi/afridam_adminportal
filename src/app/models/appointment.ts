export class appointmentModel {
  id!: string;
  userId!: string;
  subscriptionId?: string;
  specialistId?: string;
  specialty?: string;
  type?: string;
  status!: string;
  price?: number;
  scheduledAt?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}