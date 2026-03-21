import { BaseModel } from "./base-model";

export class User extends BaseModel {
    firstName: string = '';
    lastName: string = '';
    email: string = '';
    isSuspended: boolean = false;
}

export class ListUser extends BaseModel {
    firstName: string = '';
    email: string = '';
    status: string = '';
    isActive: boolean = false;
    isSuspended: boolean = false;
    override id: string = '';
}
