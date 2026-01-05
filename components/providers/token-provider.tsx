"use client";

import { createContext, useCallback, useContext } from "react";
import { useAuthStore } from "@/core/stores/auth.store";

export const TokenContext = createContext<{
  getToken: () => Promise<string | null>;
} | null>(null);

export const TokenProvider = ({ children }: { children: React.ReactNode }) => {
  const accessToken = useAuthStore(state => state.accessToken);

  const getToken = useCallback(async () => {
    if (!accessToken) {
      console.log("user not connected");
      return null;
    }
    return accessToken;
  }, [accessToken]);

  return (
    <TokenContext.Provider value={{ getToken }}>
      {children}
    </TokenContext.Provider>
  );
};

export const useTokenProvider = () => {
  const ctx = useContext(TokenContext);
  if (!ctx) {
    throw new Error("useTokenProvider must be used within TokenProvider");
  }
  return ctx;
};
