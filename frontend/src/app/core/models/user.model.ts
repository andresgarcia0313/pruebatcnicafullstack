export interface User {
  id: string;
  email: string;
  nombre: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}
