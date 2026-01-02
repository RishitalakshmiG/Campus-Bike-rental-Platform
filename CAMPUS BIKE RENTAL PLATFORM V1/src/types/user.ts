export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  walletBalance: number;
  createdAt: Date;
  updatedAt: Date;
}
