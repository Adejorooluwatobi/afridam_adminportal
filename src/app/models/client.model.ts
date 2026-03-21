import { PricingplanModel } from "./PricingPlan";
import { BaseModel } from "./base-model";
import { Subscription } from "./subscription.model";
import { analyzeResultModel } from "./analyzemodel";

export interface ClientProfile {
    id?: string;
    userId?: string;
    ageRange?: number;
    skinType?: string;
    knownSkinAllergies?: string[];
    previousTreatments?: string[];
}

export class Client extends BaseModel {
    firstName: string = '';
    lastName: string = '';
    email: string = '';
    status: string = '';
    isActive: boolean = false;
    isSuspended: boolean = false;
    sex: string = '';
    phoneNo: string = '';
    profile?: ClientProfile;
    override id: string = '';
    subscription?: Subscription;
    plan?: PricingplanModel;
    analyzers?: analyzeResultModel[];
    createdAt!: Date;
}
