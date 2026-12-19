import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    AssignInquiryRequest,
    InquiryDetailResponse,
    InquiryListResponse,
    InquirySummaryResponse,
    ListInquiriesParams,
    UpdateInquiryStatusRequest,
} from "../types/inquiry.types";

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
        for (const status of params.status) {
            searchParams.append("status", status);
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
        return adminFetch<InquiryListResponse>(
            `${ADMIN_ENDPOINTS.inquiries.list}${buildInquiriesQueryString(params)}`,
        );
    },

    getSummary(): Promise<InquirySummaryResponse> {
        return adminFetch<InquirySummaryResponse>(
            ADMIN_ENDPOINTS.inquiries.summary,
        );
    },

    getById(inquiryId: string): Promise<InquiryDetailResponse> {
        return adminFetch<InquiryDetailResponse>(
            ADMIN_ENDPOINTS.inquiries.detail(inquiryId),
        );
    },

    updateStatus(
        inquiryId: string,
        payload: UpdateInquiryStatusRequest,
    ): Promise<InquiryDetailResponse> {
        return adminFetch<InquiryDetailResponse>(
            ADMIN_ENDPOINTS.inquiries.updateStatus(inquiryId),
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
            ADMIN_ENDPOINTS.inquiries.assignment(inquiryId),
            {
                method: "PATCH",
                body: JSON.stringify(payload),
            },
        );
    },

    delete(inquiryId: string): Promise<void> {
        return adminFetch<void>(
            ADMIN_ENDPOINTS.inquiries.detail(inquiryId),
            {
                method: "DELETE",
            },
        );
    },

    restore(inquiryId: string): Promise<InquiryDetailResponse> {
        return adminFetch<InquiryDetailResponse>(
            ADMIN_ENDPOINTS.inquiries.restore(inquiryId),
            {
                method: "POST",
            },
        );
    },

    getAttachmentDownloadUrl(inquiryId: string, attachmentId: string): string {
        return ADMIN_ENDPOINTS.inquiries.attachmentDownload(
            inquiryId,
            attachmentId,
        );
    },
};