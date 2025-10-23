
export interface User {
    id: string;
    name: string;
    role: 'Employee' | 'Manager';
    balance: number;
}