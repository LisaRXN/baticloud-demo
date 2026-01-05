import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface AuthState {
  accessToken: string | null;
  setAccessToken: (accessToken: string) => void;
  clearTokens: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      setAccessToken: (accessToken) => set({ accessToken }),

      clearTokens: () => set({ accessToken: null }),
    }),
    {
      name: "auth-storage", // Clé de stockage
      storage: createJSONStorage(() => localStorage),
    }
  )
);
