export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  userId: string;
}

export interface AuthRepository {
  login(email: string, password: string): Promise<LoginResponse | null>;

  refreshAccessToken(): Promise<string | null>;

  logout(): Promise<void>;
}
