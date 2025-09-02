export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
  provider: 'google' | 'instagram';
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  sessionExpired: boolean;
}

export interface LoginRequest {
  provider: 'google' | 'instagram';
  accessToken: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface GoogleTokenExchangeRequest {
  idToken: string;
}
