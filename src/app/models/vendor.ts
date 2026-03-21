import { Wallet } from './wallet.model';

export class Vendors {
  id: string = '';
  companyName: string = '';
  rcNumber: string = '';
  businessAddress: string = '';
  phoneNumber: string = '';
  email: string = '';
  documentsUrl: string[] = [];
  status: string = '';
  isActive: boolean = false;
  isSuspended: boolean = false;
  createdAt: Date | undefined;
  updatedAt: Date | undefined;
  wallet?: Wallet;
}
