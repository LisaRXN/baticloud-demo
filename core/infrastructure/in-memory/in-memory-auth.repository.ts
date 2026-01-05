import { AuthRepository } from "../../ports/auth.repository";
import { useAuthStore } from "@/core/stores/auth.store";

export class InMemoryAuthRepository implements AuthRepository {
  private users = [
    {
      userId: "user-1",
      email: "test@test.com",
      password: "test1234",
    },
  ];

  private refreshToken: string | null = null;

  async login(email: string, password: string) {
    const user = this.users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) return null;

    const accessToken = `access-token-${user.userId}`;
    const refreshToken = `refresh-token-${user.userId}`;

    this.refreshToken = refreshToken;

    useAuthStore.getState().setAccessToken(accessToken);

    return {
      accessToken,
      refreshToken,
      userId: user.userId,
    };
  }

  async refreshAccessToken(): Promise<string | null> {
    if (!this.refreshToken) return null;

    const newAccessToken = `access-token-refreshed`;

    useAuthStore.getState().setAccessToken(newAccessToken);

    return newAccessToken;
  }

  async logout(): Promise<void> {
    const authStore = useAuthStore.getState();
    authStore.setAccessToken("");
  }
}
