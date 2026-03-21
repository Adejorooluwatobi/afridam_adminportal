import { Wallet } from './wallet.model';

export class specialistModel {
  id!: string;
  firstName!: string;
  lastName!: string;
  email!: string;
  phoneNo!: string;
  sex!: string;
  documents!: string[];
  status!: string;
  isActive!: boolean;
  isSuspended!: boolean;
  wallet?: Wallet;
  type?: string;

  get specialistName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
