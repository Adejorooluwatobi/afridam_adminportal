export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  startDate: string;
  endDate: string;
  remainingSessions: number;
  status: string;
  autoRenew: boolean;
  createdAt: string;
  updatedAt: string;
}
