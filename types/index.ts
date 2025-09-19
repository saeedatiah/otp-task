export type User={
    email:string;
    password?:string;
    confirmPassword?:string;
} 

export type Order = {
  id?: string;
  orderNumber: string;
  location: string;
  createdAt: Date;
};