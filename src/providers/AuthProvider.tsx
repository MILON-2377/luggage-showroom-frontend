"use client";

import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import { useQueryClient } from "@tanstack/react-query";

import { handleUnauthorized } from "../lib/api/auth/handle-unauthorized";
import { isApiError } from "../lib/api/errors/api-error";

import { useAuthMe } from "../feature/auth/me/hooks/useAuthMe";
import type { AuthUser } from "../feature/auth/me/types/auth-me.types";

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: Error | null;
  refetchUser: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  const {
    data: user,
    isPending,
    error,
    refetch,
  } = useAuthMe();

  useEffect(() => {
    if (error && isApiError(error) && (error.status === 401 || error.status === 403)) {
      handleUnauthorized(queryClient);
    }
  }, [error, queryClient]);

  useEffect(() => {
    const handleSessionInvalidated = () =>
      handleUnauthorized(queryClient, { clearServerSession: false });
    window.addEventListener("bagguage:auth-session-invalidated", handleSessionInvalidated);
    return () => window.removeEventListener("bagguage:auth-session-invalidated", handleSessionInvalidated);
  }, [queryClient]);

  const value: AuthContextValue = {
    user: user ?? null,
    isAuthenticated: Boolean(user),
    isLoading: isPending,
    error,
    refetchUser: () => {
      void refetch();
    },
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
