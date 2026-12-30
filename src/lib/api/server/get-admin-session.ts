import "server-only";

import { cache } from "react";
import { connection } from "next/server";

import { API_CONFIG } from "@/src/config/api";

import { getApiBaseUrl } from "./api-env";
import { getAccessToken } from "./get-access-token";

const VERIFY_TIMEOUT_MS = 15_000;
export type AdminSessionStatus =
  | "authenticated"
  | "unauthenticated"
  | "unavailable";

export type AdminSessionSnapshot = {
  status: AdminSessionStatus;
  roleSlugs: string[];
};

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

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function collectRoleSlugs(payload: unknown): string[] {
  const root = asRecord(payload);
  if (!root) return [];

  const nestedRecords = [
    asRecord(root.user),
    asRecord(root.admin_user),
    asRecord(root.data),
    asRecord(asRecord(root.data)?.user),
    asRecord(asRecord(root.data)?.admin_user),
  ].filter((value): value is Record<string, unknown> => value !== null);
  const records = [root, ...nestedRecords];
  const slugs = new Set<string>();

  for (const record of records) {
    const roleLists = [record.roles];

    for (const roleList of roleLists) {
      if (!Array.isArray(roleList)) continue;

      for (const role of roleList) {
        if (typeof role === "string") {
          slugs.add(role);
          continue;
        }

        const roleRecord = asRecord(role);
        if (typeof roleRecord?.slug === "string") {
          slugs.add(roleRecord.slug);
        }
      }
    }

  }

  return [...slugs];
}

const getAdminSessionSnapshotCached = cache(
  async (): Promise<AdminSessionSnapshot> => {
    await connection();

    const accessToken = await getAccessToken();
    if (!accessToken) {
      return { status: "unauthenticated", roleSlugs: [] };
    }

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

      if (response.status === 401 || response.status === 403) {
        await response.body?.cancel().catch(() => undefined);
        return { status: "unauthenticated", roleSlugs: [] };
      }

      if (!response.ok) {
        await response.body?.cancel().catch(() => undefined);
        return { status: "unavailable", roleSlugs: [] };
      }

      const payload: unknown = await response.json().catch(() => null);
      return {
        status: "authenticated",
        roleSlugs: collectRoleSlugs(payload),
      };
    } catch (error) {
      console.error("[admin-session] backend request failed:", {
        name: error instanceof Error ? error.name : "UnknownError",
      });
      return { status: "unavailable", roleSlugs: [] };
    }
  },
);

export function getAdminSessionSnapshot(): Promise<AdminSessionSnapshot> {
  return getAdminSessionSnapshotCached();
}

export async function getAdminSessionStatus(): Promise<AdminSessionStatus> {
  return (await getAdminSessionSnapshot()).status;
}

export async function hasAdminSession(): Promise<boolean> {
  return (await getAdminSessionStatus()) === "authenticated";
}
