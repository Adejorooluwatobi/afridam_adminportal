import { BaseModel } from "./base-model";
import { AdminType } from "./admin-type.enum";

export class Admin extends BaseModel {
    firstName: string = '';
    lastName: string = '';
    username: string = '';
    email: string = '';
    type: AdminType = AdminType.OPERATIONS_ADMIN;
    phoneNo: string = '';
    isActive: boolean = true;
    isSuspended: boolean = false;
    createdAt?: string;
    updatedAt?: string;
    lastLoginAt?: string;
}

export interface WebhookLog {
    id: string;
    event: string;
    payload: any;
    status: string;
    createdAt: string;
}
