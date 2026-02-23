export interface User {
  id?: string;
  email: string;
  password: string;
  nombre: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type UserWithoutPassword = Omit<User, 'password'>;
