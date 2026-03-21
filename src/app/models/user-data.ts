import { AdminType } from './admin-type.enum';

export class UserData {
    name: string = '';
    email: string = '';
    type?: AdminType;
}
