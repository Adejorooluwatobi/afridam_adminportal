import { BaseModel } from "./base-model";

export class PricingplanModel extends BaseModel {
  override id: string = '';
  name!: string;
  type!: string;
  price!: number;
  durationDays!: number;
  appointmentLimit!: number;
  isInstantSession!: boolean;
  paystackPlanCode?: string;
  description!: string[];
  isActive!: boolean;
  createdAt!:string;
  updatedAt!:string;
}
