export interface Transaction {
  id: string;
  walletId: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  description: string;
  relatedEntityId: string;
  relatedEntityType: 'TRANSACTION' | 'ORDER' | 'APPOINTMENT' | 'SUBSCRIPTION';
  createdAt: string;
  updatedAt: string;
}

export interface GlobalTransaction {
  id: string;
  amount: number;
  status: string;
  reference: string;
  method: string;
  currency: string;
  description: string;
  customerEmail: string;
  userId?: string;
  createdAt: string;
  updatedAt: string;
}
