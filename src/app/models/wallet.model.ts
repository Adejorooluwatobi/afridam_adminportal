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

export interface Wallet {
  id: string;
  ownerId: string;
  ownerType: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
  transactions?: Transaction[];
  withdrawalRequests?: WithdrawalRequest[];
}

export interface WithdrawalRequest {
  id: string;
  walletId: string;
  wallet?: string;
  amount: number;
  status: 'PENDING' | 'APPROVED' | 'PAID' | 'REJECTED';
  requestedById: string;
  requestedByType: string;
  approvedById?: string;
  requestedAt: string;
  approvedAt?: string;
  paidAt?: string;
  adminNotes?: string;
}
