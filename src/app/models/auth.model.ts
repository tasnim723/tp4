// src/app/models/auth.model.ts

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  role?: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  username: string;
  role: string;
}

export interface UserProfile {
  id: number;
  username: string;
  role: string;
  createdAt: string;
  isActive: boolean;
}
