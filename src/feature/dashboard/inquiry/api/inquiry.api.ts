import type {
    AssignInquiryRequest,
    InquiryDetailResponse,
    InquiryListResponse,
    InquirySummaryResponse,
    ListInquiriesParams,
    UpdateInquiryStatusRequest,
} from "../types/inquiry.types";

const INQUIRIES_BASE_URL = "/api/server/admin/inquiries";

export class InquiryApiError extends Error {
    public readonly status: number;
    public readonly code?: string;

    constructor(message: string, status: number, code?: string) {
        super(message);
        this.name = "InquiryApiError";
        this.status = status;
        this.code = code;
    }
}

async function parseErrorResponse(response: Response): Promise<InquiryApiError> {
    let message = `Request failed with status ${response.status}.`;
    let code: string | undefined;

    try {
        const body = (await response.json()) as {
            detail?: string | { message?: string; code?: string };
            message?: string;
            code?: string;
        };

        if (typeof body.detail === "string" && body.detail.trim()) {
            message = body.detail;
        } else if (body.detail && typeof body.detail === "object") {
            message = body.detail.message ?? message;
            code = body.detail.code;
        } else if (body.message?.trim()) {
            message = body.message;
        }

        if (!code && typeof body.code === "string") {
            code = body.code;
        }
    } catch {
        // Keep fallback message when response body is not JSON
    }

    return new InquiryApiError(message, response.status, code);
}

async function requestJson<T>(
    input: string,
    init?: RequestInit,
): Promise<T> {

    const headers = new Headers(init?.headers);
    if (init?.body && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(input, {
        ...init,
        headers: {
            "Content-Type": "application/json",
            ...(init?.headers ?? {}),
        },
        cache: "no-store",
    });

    if (!response.ok) {
        throw await parseErrorResponse(response);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return (await response.json()) as T;
}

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
        return requestJson<InquiryListResponse>(`${INQUIRIES_BASE_URL}${queryString}`);
    },

    getSummary(): Promise<InquirySummaryResponse> {
        return requestJson<InquirySummaryResponse>(`${INQUIRIES_BASE_URL}/summary`);
    },

    getById(inquiryId: string): Promise<InquiryDetailResponse> {
        return requestJson<InquiryDetailResponse>(
            `${INQUIRIES_BASE_URL}/${encodeURIComponent(inquiryId)}`,
        );
    },

    updateStatus(
        inquiryId: string,
        payload: UpdateInquiryStatusRequest,
    ): Promise<InquiryDetailResponse> {
        return requestJson<InquiryDetailResponse>(
            `${INQUIRIES_BASE_URL}/${encodeURIComponent(inquiryId)}/status`,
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
        return requestJson<InquiryDetailResponse>(
            `${INQUIRIES_BASE_URL}/${encodeURIComponent(inquiryId)}/assignment`,
            {
                method: "PATCH",
                body: JSON.stringify(payload),
            },
        );
    },

    delete(inquiryId: string): Promise<void> {
        return requestJson<void>(
            `${INQUIRIES_BASE_URL}/${encodeURIComponent(inquiryId)}`,
            {
                method: "DELETE",
            },
        );
    },

    restore(inquiryId: string): Promise<InquiryDetailResponse> {
        return requestJson<InquiryDetailResponse>(
            `${INQUIRIES_BASE_URL}/${encodeURIComponent(inquiryId)}/restore`,
            {
                method: "POST",
            },
        );
    },

    getAttachmentDownloadUrl(inquiryId: string, attachmentId: string): string {
        return `${INQUIRIES_BASE_URL}/${encodeURIComponent(inquiryId)}/attachments/${encodeURIComponent(attachmentId)}/download`;
    },
};