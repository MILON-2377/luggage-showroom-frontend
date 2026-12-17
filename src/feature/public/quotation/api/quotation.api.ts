import {
  buildApiPath,
  publicFetch,
  type BlobResponse,
} from "@/src/lib/api/client";

import type {
  AcceptPublicQuotationPayload,
  AcceptPublicQuotationResponse,
  CreateQuotationChangeRequestPayload,
  PublicQuotation,
  QuotationChangeRequestResponse,
  RejectPublicQuotationPayload,
  RejectPublicQuotationResponse,
} from "../types/quotation.types";

function buildQuotationPath(token: string, suffix = ""): string {
  return `quotations/${encodeURIComponent(token)}${suffix}`;
}

function jsonBody(payload: unknown): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  };
}

export function fetchPublicQuotation(
  token: string,
  signal?: AbortSignal,
): Promise<PublicQuotation> {
  return publicFetch<PublicQuotation>(buildQuotationPath(token), { signal });
}

export function getPublicQuotationPdfUrl(token: string): string {
  return buildApiPath("PUBLIC", buildQuotationPath(token, "/pdf"));
}

export function fetchPublicQuotationPdfBlob(
  token: string,
): Promise<BlobResponse> {
  return publicFetch<BlobResponse>(buildQuotationPath(token, "/pdf"), {
    responseType: "blob",
  });
}

export function acceptPublicQuotation(
  token: string,
  payload: AcceptPublicQuotationPayload,
): Promise<AcceptPublicQuotationResponse> {
  return publicFetch<AcceptPublicQuotationResponse>(
    buildQuotationPath(token, "/accept"),
    jsonBody(payload),
  );
}

export function rejectPublicQuotation(
  token: string,
  payload: RejectPublicQuotationPayload,
): Promise<RejectPublicQuotationResponse> {
  return publicFetch<RejectPublicQuotationResponse>(
    buildQuotationPath(token, "/reject"),
    jsonBody(payload),
  );
}

export function createPublicQuotationChangeRequest(
  token: string,
  payload: CreateQuotationChangeRequestPayload,
): Promise<QuotationChangeRequestResponse> {
  return publicFetch<QuotationChangeRequestResponse>(
    buildQuotationPath(token, "/change-requests"),
    jsonBody(payload),
  );
}