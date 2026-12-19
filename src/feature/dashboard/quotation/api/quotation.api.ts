import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    CancelQuotationRequest,
    CancelQuotationResponse,
    CreateQuotationAccessTokenResponse,
    CreateQuotationRequest,
    CreateQuotationResponse,
    CreateQuotationVersionRequest,
    CreateQuotationVersionResponse,
    ExtendQuotationValidityRequest,
    ExtendQuotationValidityResponse,
    GetInquiryQuotationsResponse,
    GetQuotationAccessTokensResponse,
    GetQuotationActivitiesResponse,
    GetQuotationVersionResponse,
    GetQuotationVersionsResponse,
    ListQuotationsParams,
    QuotationDetailResponse,
    QuotationListResponse,
    QuotationStatsResponse,
    RestoreQuotationResponse,
    SendQuotationResponse,
    UpdateQuotationRequest,
    UpdateQuotationResponse,
    UpdateQuotationVersionRequest,
    UpdateQuotationVersionResponse,
} from "../types/quotation.types";

export class QuotationApiError extends Error {
    public readonly status: number;
    public readonly code?: string;

    constructor(message: string, status: number, code?: string) {
        super(message);
        this.name = "QuotationApiError";
        this.status = status;
        this.code = code;
    }
}

async function parseErrorResponse(
    response: Response,
): Promise<QuotationApiError> {
    let message = `Request failed with status ${response.status}.`;
    let code: string | undefined;

    try {
        const body = (await response.json()) as {
            detail?: string | { message?: string; code?: string };
            message?: string;
            code?: string;
            error?: {
                code?: string;
                message?: string;
                details?: unknown;
            };
        };

        if (body.error?.message?.trim()) {
            message = body.error.message.trim();
        } else if (typeof body.detail === "string" && body.detail.trim()) {
            message = body.detail.trim();
        } else if (body.detail && typeof body.detail === "object") {
            message = body.detail.message?.trim() || message;
            code = body.detail.code;
        } else if (body.message?.trim()) {
            message = body.message.trim();
        }

        code =
            body.error?.code ??
            code ??
            (typeof body.code === "string" ? body.code : undefined);
    } catch {
        // Keep fallback message when response body is not JSON
    }

    return new QuotationApiError(message, response.status, code);
}

function buildQuotationsQueryString(params: ListQuotationsParams): string {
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
    if (params.status) {
        searchParams.set("status", params.status);
    }
    if (params.inquiry_id && params.inquiry_id.trim()) {
        searchParams.set("inquiry_id", params.inquiry_id.trim());
    }
    if (params.created_from) {
        searchParams.set("created_from", params.created_from);
    }
    if (params.created_to) {
        searchParams.set("created_to", params.created_to);
    }
    if (
        params.expiring_within_days !== undefined &&
        params.expiring_within_days !== null
    ) {
        searchParams.set(
            "expiring_within_days",
            String(params.expiring_within_days),
        );
    }
    if (params.include_deleted !== undefined) {
        searchParams.set("include_deleted", String(params.include_deleted));
    }
    if (params.sort_by) {
        searchParams.set("sort_by", params.sort_by);
    }
    if (params.sort_order) {
        searchParams.set("sort_order", params.sort_order);
    }

    const query = searchParams.toString();
    return query ? `?${query}` : "";
}

async function requestJson<T>(
    input: string,
    init?: RequestInit,
): Promise<T> {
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

export const quotationApi = {
    list(params: ListQuotationsParams = {}): Promise<QuotationListResponse> {
        return requestJson<QuotationListResponse>(
            `${ADMIN_ENDPOINTS.quotations.list}${buildQuotationsQueryString(params)}`,
        );
    },

    getStats(): Promise<QuotationStatsResponse> {
        return requestJson<QuotationStatsResponse>(
            ADMIN_ENDPOINTS.quotations.stats,
        );
    },

    create(payload: CreateQuotationRequest): Promise<CreateQuotationResponse> {
        return requestJson<CreateQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.create,
            {
                method: "POST",
                body: JSON.stringify(payload),
            },
        );
    },

    getById(quotationId: string): Promise<QuotationDetailResponse> {
        return requestJson<QuotationDetailResponse>(
            ADMIN_ENDPOINTS.quotations.detail(quotationId),
        );
    },

    update(
        quotationId: string,
        payload: UpdateQuotationRequest,
    ): Promise<UpdateQuotationResponse> {
        return requestJson<UpdateQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.detail(quotationId),
            {
                method: "PATCH",
                body: JSON.stringify(payload),
            },
        );
    },

    delete(quotationId: string): Promise<void> {
        return requestJson<void>(
            ADMIN_ENDPOINTS.quotations.detail(quotationId),
            {
                method: "DELETE",
            },
        );
    },

    restore(quotationId: string): Promise<RestoreQuotationResponse> {
        return requestJson<RestoreQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.restore(quotationId),
            {
                method: "POST",
            },
        );
    },

    send(quotationId: string): Promise<SendQuotationResponse> {
        return requestJson<SendQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.send(quotationId),
            {
                method: "POST",
            },
        );
    },

    extendValidity(
        quotationId: string,
        payload: ExtendQuotationValidityRequest,
    ): Promise<ExtendQuotationValidityResponse> {
        return requestJson<ExtendQuotationValidityResponse>(
            ADMIN_ENDPOINTS.quotations.extendValidity(quotationId),
            {
                method: "POST",
                body: JSON.stringify(payload),
            },
        );
    },

    cancel(
        quotationId: string,
        payload?: CancelQuotationRequest,
    ): Promise<CancelQuotationResponse> {
        return requestJson<CancelQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.cancel(quotationId),
            {
                method: "POST",
                body: JSON.stringify(payload ?? {}),
            },
        );
    },

    getByInquiryId(inquiryId: string): Promise<GetInquiryQuotationsResponse> {
        return requestJson<GetInquiryQuotationsResponse>(
            ADMIN_ENDPOINTS.quotations.byInquiryId(inquiryId),
        );
    },

    createVersion(
        quotationId: string,
        payload: CreateQuotationVersionRequest,
    ): Promise<CreateQuotationVersionResponse> {
        return requestJson<CreateQuotationVersionResponse>(
            ADMIN_ENDPOINTS.quotations.versions(quotationId),
            {
                method: "POST",
                body: JSON.stringify(payload),
            },
        );
    },

    updateCurrentVersion(
        quotationId: string,
        payload: UpdateQuotationVersionRequest,
    ): Promise<UpdateQuotationVersionResponse> {
        return requestJson<UpdateQuotationVersionResponse>(
            ADMIN_ENDPOINTS.quotations.currentVersion(quotationId),
            {
                method: "PUT",
                body: JSON.stringify(payload),
            },
        );
    },

    getVersions(quotationId: string): Promise<GetQuotationVersionsResponse> {
        return requestJson<GetQuotationVersionsResponse>(
            ADMIN_ENDPOINTS.quotations.versions(quotationId),
        );
    },

    getVersion(
        quotationId: string,
        versionId: string,
    ): Promise<GetQuotationVersionResponse> {
        return requestJson<GetQuotationVersionResponse>(
            ADMIN_ENDPOINTS.quotations.version(quotationId, versionId),
        );
    },

    async getVersionPdfBlob(
        quotationId: string,
        versionId: string,
    ): Promise<Blob> {
        const response = await fetch(
            `/api/server/admin/${ADMIN_ENDPOINTS.quotations.versionPdf(quotationId, versionId)}`,
            { cache: "no-store" },
        );

        if (!response.ok) {
            throw await parseErrorResponse(response);
        }

        return response.blob();
    },

    getAccessTokens(
        quotationId: string,
    ): Promise<GetQuotationAccessTokensResponse> {
        return requestJson<GetQuotationAccessTokensResponse>(
            ADMIN_ENDPOINTS.quotations.accessTokens(quotationId),
        );
    },

    createAccessToken(
        quotationId: string,
    ): Promise<CreateQuotationAccessTokenResponse> {
        return requestJson<CreateQuotationAccessTokenResponse>(
            ADMIN_ENDPOINTS.quotations.accessTokens(quotationId),
            {
                method: "POST",
            },
        );
    },

    revokeAccessToken(quotationId: string, tokenId: string): Promise<void> {
        return requestJson<void>(
            ADMIN_ENDPOINTS.quotations.accessToken(quotationId, tokenId),
            {
                method: "DELETE",
            },
        );
    },

    revokeAllAccessTokens(quotationId: string): Promise<void> {
        return requestJson<void>(
            ADMIN_ENDPOINTS.quotations.accessTokens(quotationId),
            {
                method: "DELETE",
            },
        );
    },

    getActivities(
        quotationId: string,
    ): Promise<GetQuotationActivitiesResponse> {
        return requestJson<GetQuotationActivitiesResponse>(
            ADMIN_ENDPOINTS.quotations.activities(quotationId),
        );
    },
};