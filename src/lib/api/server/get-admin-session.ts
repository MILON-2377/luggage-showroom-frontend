import "server-only";

import { connection } from "next/server";

import { API_CONFIG } from "@/src/config/api";

import { getApiBaseUrl } from "./api-env";
import { getAccessToken } from "./get-access-token";


const VERIFY_TIMEOUT_MS = 8_000;
export type AdminSessionStatus =
  | "authenticated"
  | "unauthenticated"
  | "unavailable";

function trimSlashes(value: string): string {
  return value.replace(/^\/+|\/+$/g, "");
}

function buildMeUrl(): URL {
  const endpoint = [
    trimSlashes(API_CONFIG.API_PREFIX),
    trimSlashes(API_CONFIG.BACKEND.ADMIN),
    "auth/me",
  ].join("/");

  const url = new URL(getApiBaseUrl());
  url.pathname = `/${endpoint}`;

  return url;
}

async function verifySessionWithBackend(
  accessToken: string,
): Promise<AdminSessionStatus> {
  try {
    const response = await fetch(buildMeUrl(), {
      method: "GET",
      headers: {
        accept: "application/json",
        cookie: `${API_CONFIG.AUTH.ACCESS_COOKIE}=${accessToken}`,
      },
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
    });

    await response.body?.cancel().catch(() => undefined);

    if (response.ok) {
      return "authenticated";
    }

    if (response.status === 401 || response.status === 403) {
      return "unauthenticated";
    }

    return "unavailable";
  } catch (error) {
    console.error("[admin-session] backend request failed:", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return "unavailable";
  }
}

export async function getAdminSessionStatus(): Promise<AdminSessionStatus> {
  await connection();

  const accessToken = await getAccessToken();

  return accessToken
    ? verifySessionWithBackend(accessToken)
    : "unauthenticated";
}

export async function hasAdminSession(): Promise<boolean> {
  return (await getAdminSessionStatus()) === "authenticated";
}