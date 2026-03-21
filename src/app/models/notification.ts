export interface Notification {
  id: string;
  userId?: string;
  adminId?: string;
  vendorId?: string;
  specialistId?: string;
  isGeneral?: boolean;
  title: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  time?: string;
  isRead: boolean;
  isDelivered?: boolean;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}
