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

const QUOTATIONS_BASE_URL = "/api/server/admin/quotations";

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
        searchParams.set("expiring_within_days", String(params.expiring_within_days));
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
        const queryString = buildQuotationsQueryString(params);
        return requestJson<QuotationListResponse>(
            `${QUOTATIONS_BASE_URL}${queryString}`,
        );
    },

    getStats(): Promise<QuotationStatsResponse> {
        return requestJson<QuotationStatsResponse>(`${QUOTATIONS_BASE_URL}/stats`);
    },

    create(payload: CreateQuotationRequest): Promise<CreateQuotationResponse> {
        return requestJson<CreateQuotationResponse>(`${QUOTATIONS_BASE_URL}`, {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    getById(quotationId: string): Promise<QuotationDetailResponse> {
        return requestJson<QuotationDetailResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}`,
        );
    },

    update(
        quotationId: string,
        payload: UpdateQuotationRequest,
    ): Promise<UpdateQuotationResponse> {
        return requestJson<UpdateQuotationResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}`,
            {
                method: "PATCH",
                body: JSON.stringify(payload),
            },
        );
    },

    delete(quotationId: string): Promise<void> {
        return requestJson<void>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}`,
            {
                method: "DELETE",
            },
        );
    },

    restore(quotationId: string): Promise<RestoreQuotationResponse> {
        return requestJson<RestoreQuotationResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/restore`,
            {
                method: "POST",
            },
        );
    },

    send(quotationId: string): Promise<SendQuotationResponse> {
        return requestJson<SendQuotationResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/send`,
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
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/extend-validity`,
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
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/cancel`,
            {
                method: "POST",
                body: JSON.stringify(payload ?? {}),
            },
        );
    },

    getByInquiryId(inquiryId: string): Promise<GetInquiryQuotationsResponse> {
        return requestJson<GetInquiryQuotationsResponse>(
            `${QUOTATIONS_BASE_URL}/inquiries/${encodeURIComponent(inquiryId)}/quotations`,
        );
    },

    createVersion(
        quotationId: string,
        payload: CreateQuotationVersionRequest,
    ): Promise<CreateQuotationVersionResponse> {
        return requestJson<CreateQuotationVersionResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/versions`,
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
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/versions/current`,
            {
                method: "PUT",
                body: JSON.stringify(payload),
            },
        );
    },

    getVersions(quotationId: string): Promise<GetQuotationVersionsResponse> {
        return requestJson<GetQuotationVersionsResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/versions`,
        );
    },

    getVersion(
        quotationId: string,
        versionId: string,
    ): Promise<GetQuotationVersionResponse> {
        return requestJson<GetQuotationVersionResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/versions/${encodeURIComponent(versionId)}`,
        );
    },

    async getVersionPdfBlob(
        quotationId: string,
        versionId: string,
    ): Promise<Blob> {
        const response = await fetch(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/versions/${encodeURIComponent(versionId)}/pdf`,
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
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/access-tokens`,
        );
    },

    createAccessToken(
        quotationId: string,
    ): Promise<CreateQuotationAccessTokenResponse> {
        return requestJson<CreateQuotationAccessTokenResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/access-tokens`,
            {
                method: "POST",
            },
        );
    },

    revokeAccessToken(quotationId: string, tokenId: string): Promise<void> {
        return requestJson<void>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/access-tokens/${encodeURIComponent(tokenId)}`,
            {
                method: "DELETE",
            },
        );
    },

    revokeAllAccessTokens(quotationId: string): Promise<void> {
        return requestJson<void>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/access-tokens`,
            {
                method: "DELETE",
            },
        );
    },

    getActivities(
        quotationId: string,
    ): Promise<GetQuotationActivitiesResponse> {
        return requestJson<GetQuotationActivitiesResponse>(
            `${QUOTATIONS_BASE_URL}/${encodeURIComponent(quotationId)}/activity`,
        );
    },
};