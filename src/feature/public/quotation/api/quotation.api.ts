import type {
  AcceptPublicQuotationPayload,
  AcceptPublicQuotationResponse,
  CreateQuotationChangeRequestPayload,
  PublicQuotation,
  QuotationApiError,
  QuotationChangeRequestResponse,
  RejectPublicQuotationPayload,
  RejectPublicQuotationResponse,
} from "../types/quotation.types";

const QUOTATIONS_PROXY_BASE = "/api/server/public/quotations";

interface FastApiValidationDetail {
  loc?: Array<string | number>;
  msg?: string;
}

function buildQuotationUrl(token: string, suffix = ""): string {
  const encodedToken = encodeURIComponent(token);
  return `${QUOTATIONS_PROXY_BASE}/${encodedToken}${suffix}`;
}

async function parseErrorResponse(response: Response): Promise<QuotationApiError> {
  let message = "Request failed. Please try again.";
  const fieldErrors: Record<string, string> = {};

  try {
    const data = await response.json();

    if (typeof data?.detail === "string") {
      message = data.detail;
    } else if (Array.isArray(data?.detail)) {
      message = "Please check the highlighted fields.";
      for (const err of data.detail as FastApiValidationDetail[]) {
        const field = err.loc?.[err.loc.length - 1];
        if (typeof field === "string" && err.msg) {
          fieldErrors[field] = err.msg;
        }
      }
    } else if (typeof data?.message === "string") {
      message = data.message;
    }
  } catch {
    if (response.status === 404) {
      message = "Quotation not found or link has expired.";
    } else if (response.status === 429) {
      message = "Too many requests. Please wait a moment and try again.";
    }
  }

  return {
    status: response.status,
    message,
    fieldErrors: Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined,
  };
}

export async function fetchPublicQuotation(
  token: string,
  signal?: AbortSignal,
): Promise<PublicQuotation> {
  const res = await fetch(buildQuotationUrl(token), {
    method: "GET",
    cache: "no-store",
    signal,
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  return res.json();
}

export function getPublicQuotationPdfUrl(token: string): string {
  return buildQuotationUrl(token, "/pdf");
}

export async function fetchPublicQuotationPdfBlob(
  token: string,
): Promise<{ blob: Blob; filename: string }> {
  const res = await fetch(getPublicQuotationPdfUrl(token), {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  const disposition = res.headers.get("Content-Disposition") ?? "";
  const match = /filename="?([^";]+)"?/i.exec(disposition);
  const filename = match?.[1]?.trim() || "quotation.pdf";
  const blob = await res.blob();

  return { blob, filename };
}

export async function acceptPublicQuotation(
  token: string,
  payload: AcceptPublicQuotationPayload,
): Promise<AcceptPublicQuotationResponse> {
  const res = await fetch(buildQuotationUrl(token, "/accept"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  return res.json();
}

export async function rejectPublicQuotation(
  token: string,
  payload: RejectPublicQuotationPayload,
): Promise<RejectPublicQuotationResponse> {
  const res = await fetch(buildQuotationUrl(token, "/reject"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  return res.json();
}

export async function createPublicQuotationChangeRequest(
  token: string,
  payload: CreateQuotationChangeRequestPayload,
): Promise<QuotationChangeRequestResponse> {
  const res = await fetch(buildQuotationUrl(token, "/change-requests"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  return res.json();
}