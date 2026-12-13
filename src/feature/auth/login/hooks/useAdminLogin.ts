// src/feature/auth/hooks/useAdminLogin.ts
"use client";

import { useMutation } from "@tanstack/react-query";

import { resetClientAuthRefreshState } from "@/src/lib/api/client/api-fetch";

import { adminLogin } from "../api/admin-login.api";
import type {
  AdminLoginRequest,
  AdminLoginResponse,
} from "../types/admin-login.types";

export function useAdminLogin() {
  return useMutation<AdminLoginResponse, Error, AdminLoginRequest>({
    mutationFn: async (payload) => {
      const response = await adminLogin(payload);
      resetClientAuthRefreshState();
      return response;
    },
    retry: false,
  });
}