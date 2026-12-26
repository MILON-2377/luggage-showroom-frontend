import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  OwnAvatar,
  OwnProfile,
  UpdateOwnProfileRequest,
} from "../types/profile.types";

export function getOwnProfile(signal?: AbortSignal) {
  return adminFetch<OwnProfile>(ADMIN_ENDPOINTS.auth.meProfile, { signal });
}

export function updateOwnProfile(payload: UpdateOwnProfileRequest) {
  return adminFetch<OwnProfile>(ADMIN_ENDPOINTS.auth.meProfile, {
    method: "PATCH",
    body: payload,
  });
}

export function getOwnAvatar(signal?: AbortSignal) {
  return adminFetch<OwnAvatar>(ADMIN_ENDPOINTS.auth.meAvatar, { signal });
}

export function setOwnAvatar(media_asset_id: string) {
  return adminFetch<OwnAvatar>(ADMIN_ENDPOINTS.auth.meAvatar, {
    method: "PUT",
    body: { media_asset_id },
  });
}

export function deleteOwnAvatar() {
  return adminFetch<void>(ADMIN_ENDPOINTS.auth.meAvatar, { method: "DELETE" });
}
