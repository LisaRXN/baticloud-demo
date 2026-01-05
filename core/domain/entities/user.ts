export interface User {
    id: string;
    companyId?: string;
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    isActive: boolean;
    createdAt?: string; 
    updatedAt?: string; 
}