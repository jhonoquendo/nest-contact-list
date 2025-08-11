export class UserEntity{
    id: number;
    name:string;
    username:string;
    password?:string;
    createdAt:Date;
    contacts?: any[];
}