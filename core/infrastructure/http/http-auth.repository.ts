import { useAuthStore } from "@/core/stores/auth.store";
import { AuthRepository } from "../../ports/auth.repository";
import Cookies from 'js-cookie';

export class HttpAuthRepository implements AuthRepository {
  private apiUrl: string = process.env.NEXT_PUBLIC_API_URL!;

  async login(
    email: string,
    password: string
  ): Promise<{
    accessToken: string;
    refreshToken: string;
    userId: string;
  } | null> {
    const authStore = useAuthStore.getState();

    const res = await fetch(`${this.apiUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) return null;

    const data = await res.json();
    authStore.setAccessToken(data.accessToken);

    // Stocke refresh token en cookie sécurisé
    Cookies.set("refreshToken", data.refreshToken, {
      secure: true,
      sameSite: "strict",
      expires: 7, // durée de vie en jours
    });

    return data;
  }

   async refreshAccessToken() {
    const refreshToken = Cookies.get('refreshToken');
    if (!refreshToken) return null;
  
    const res = await fetch(`${this.apiUrl}/api/auth/refresh`, {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
      headers: { 'Content-Type': 'application/json' },
    });
  
    if (!res.ok) return null;
  
    const { accessToken } = await res.json();
    useAuthStore.getState().setAccessToken(accessToken);
    return accessToken;
  }

  async logout(): Promise<void> {
    const authStore = useAuthStore.getState();
    authStore.setAccessToken("");
    Cookies.remove("refreshToken");
  }
  
}
