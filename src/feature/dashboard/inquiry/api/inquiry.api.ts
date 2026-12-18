import { adminFetch } from "@/src/lib/api/client";

import type {
  AssignInquiryRequest,
  InquiryDetailResponse,
  InquiryListResponse,
  InquirySummaryResponse,
  ListInquiriesParams,
  UpdateInquiryStatusRequest,
} from "../types/inquiry.types";

const INQUIRIES_BASE_PATH = "inquiries";
const INQUIRIES_PROXY_URL = "/api/server/admin/inquiries";

function buildInquiriesQueryString(params: ListInquiriesParams): string {
  const searchParams = new URLSearchParams();

  if (params.page !== undefined) {
    searchParams.set("page", String(params.page));
  }
  if (params.page_size !== undefined) {
    searchParams.set("page_size", String(params.page_size));
  }
  if (params.search && params.search.trim()) {
    searchParams.set("search", params.search.trim());
  }
  if (params.status && params.status.length > 0) {
    for (const s of params.status) {
      searchParams.append("status", s);
    }
  }
  if (params.source) {
    searchParams.set("source", params.source);
  }
  if (params.assigned_to && params.assigned_to.trim()) {
    searchParams.set("assigned_to", params.assigned_to.trim());
  }
  if (params.unassigned) {
    searchParams.set("unassigned", "true");
  }
  if (params.created_from) {
    searchParams.set("created_from", params.created_from);
  }
  if (params.created_to) {
    searchParams.set("created_to", params.created_to);
  }
  if (params.has_attachments !== undefined && params.has_attachments !== null) {
    searchParams.set("has_attachments", String(params.has_attachments));
  }

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export const inquiryApi = {
  list(params: ListInquiriesParams = {}): Promise<InquiryListResponse> {
    const queryString = buildInquiriesQueryString(params);
    return adminFetch<InquiryListResponse>(
      `${INQUIRIES_BASE_PATH}${queryString}`,
    );
  },

  getSummary(): Promise<InquirySummaryResponse> {
    return adminFetch<InquirySummaryResponse>(`${INQUIRIES_BASE_PATH}/summary`);
  },

  getById(inquiryId: string): Promise<InquiryDetailResponse> {
    return adminFetch<InquiryDetailResponse>(
      `${INQUIRIES_BASE_PATH}/${encodeURIComponent(inquiryId)}`,
    );
  },

  updateStatus(
    inquiryId: string,
    payload: UpdateInquiryStatusRequest,
  ): Promise<InquiryDetailResponse> {
    return adminFetch<InquiryDetailResponse>(
      `${INQUIRIES_BASE_PATH}/${encodeURIComponent(inquiryId)}/status`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
    );
  },

  assign(
    inquiryId: string,
    payload: AssignInquiryRequest,
  ): Promise<InquiryDetailResponse> {
    return adminFetch<InquiryDetailResponse>(
      `${INQUIRIES_BASE_PATH}/${encodeURIComponent(inquiryId)}/assignment`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
    );
  },

  delete(inquiryId: string): Promise<void> {
    return adminFetch<void>(
      `${INQUIRIES_BASE_PATH}/${encodeURIComponent(inquiryId)}`,
      {
        method: "DELETE",
      },
    );
  },

  restore(inquiryId: string): Promise<InquiryDetailResponse> {
    return adminFetch<InquiryDetailResponse>(
      `${INQUIRIES_BASE_PATH}/${encodeURIComponent(inquiryId)}/restore`,
      {
        method: "POST",
      },
    );
  },

  getAttachmentDownloadUrl(inquiryId: string, attachmentId: string): string {
    return `${INQUIRIES_PROXY_URL}/${encodeURIComponent(inquiryId)}/attachments/${encodeURIComponent(attachmentId)}/download`;
  },
};