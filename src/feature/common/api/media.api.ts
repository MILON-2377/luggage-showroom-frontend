
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  ConfirmMediaUploadRequest,
  ConfirmMediaUploadResponse,
  CreateMediaUploadIntentRequest,
  CreateMediaUploadIntentResponse,
} from "../types/media.types";

export function createMediaUploadIntent(
  payload: CreateMediaUploadIntentRequest,
  signal?: AbortSignal,
): Promise<CreateMediaUploadIntentResponse> {
  return adminFetch<CreateMediaUploadIntentResponse>(
    ADMIN_ENDPOINTS.media.createUploadIntent,
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}

export function confirmMediaUpload(
  mediaAssetId: string,
  payload: ConfirmMediaUploadRequest,
  signal?: AbortSignal,
): Promise<ConfirmMediaUploadResponse> {
  return adminFetch<ConfirmMediaUploadResponse>(
    ADMIN_ENDPOINTS.media.confirmUpload(mediaAssetId),
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}
