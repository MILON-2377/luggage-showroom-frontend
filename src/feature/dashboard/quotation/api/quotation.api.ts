
import { adminFetch } from "@/src/lib/api/client";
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

function buildQuotationsQueryString(params: ListQuotationsParams): string {
    const searchParams = new URLSearchParams();

    if (params.page !== undefined) {
        searchParams.set("page", String(params.page));
    }
    if (params.page_size !== undefined) {
        searchParams.set("page_size", String(params.page_size));
    }
    if (params.search?.trim()) {
        searchParams.set("search", params.search.trim());
    }
    if (params.status) {
        searchParams.set("status", params.status);
    }
    if (params.inquiry_id?.trim()) {
        searchParams.set("inquiry_id", params.inquiry_id.trim());
    }
    if (params.created_from) {
        searchParams.set("created_from", params.created_from);
    }
    if (params.created_to) {
        searchParams.set("created_to", params.created_to);
    }
    if (params.expiring_within_days != null) {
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

export const quotationApi = {
    list(params: ListQuotationsParams = {}): Promise<QuotationListResponse> {
        return adminFetch<QuotationListResponse>(
            `${ADMIN_ENDPOINTS.quotations.list}${buildQuotationsQueryString(params)}`,
            { cache: "no-store" },
        );
    },

    getStats(): Promise<QuotationStatsResponse> {
        return adminFetch<QuotationStatsResponse>(
            ADMIN_ENDPOINTS.quotations.stats,
            { cache: "no-store" },
        );
    },

    create(payload: CreateQuotationRequest): Promise<CreateQuotationResponse> {
        return adminFetch<CreateQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.create,
            {
                method: "POST",
                body: JSON.stringify(payload),
            },
        );
    },

    getById(quotationId: string): Promise<QuotationDetailResponse> {
        return adminFetch<QuotationDetailResponse>(
            ADMIN_ENDPOINTS.quotations.detail(quotationId),
        );
    },

    update(
        quotationId: string,
        payload: UpdateQuotationRequest,
    ): Promise<UpdateQuotationResponse> {
        return adminFetch<UpdateQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.detail(quotationId),
            {
                method: "PATCH",
                body: JSON.stringify(payload),
            },
        );
    },

    delete(quotationId: string): Promise<void> {
        return adminFetch<void>(
            ADMIN_ENDPOINTS.quotations.detail(quotationId),
            { method: "DELETE" },
        );
    },

    restore(quotationId: string): Promise<RestoreQuotationResponse> {
        return adminFetch<RestoreQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.restore(quotationId),
            { method: "POST" },
        );
    },

    send(quotationId: string): Promise<SendQuotationResponse> {
        return adminFetch<SendQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.send(quotationId),
            { method: "POST" },
        );
    },

    extendValidity(
        quotationId: string,
        payload: ExtendQuotationValidityRequest,
    ): Promise<ExtendQuotationValidityResponse> {
        return adminFetch<ExtendQuotationValidityResponse>(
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
        return adminFetch<CancelQuotationResponse>(
            ADMIN_ENDPOINTS.quotations.cancel(quotationId),
            {
                method: "POST",
                body: JSON.stringify(payload ?? {}),
            },
        );
    },

    getByInquiryId(inquiryId: string): Promise<GetInquiryQuotationsResponse> {
        return adminFetch<GetInquiryQuotationsResponse>(
            ADMIN_ENDPOINTS.quotations.byInquiryId(inquiryId),
        );
    },

    createVersion(
        quotationId: string,
        payload: CreateQuotationVersionRequest,
    ): Promise<CreateQuotationVersionResponse> {
        return adminFetch<CreateQuotationVersionResponse>(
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
        return adminFetch<UpdateQuotationVersionResponse>(
            ADMIN_ENDPOINTS.quotations.currentVersion(quotationId),
            {
                method: "PUT",
                body: JSON.stringify(payload),
            },
        );
    },

    getVersions(quotationId: string): Promise<GetQuotationVersionsResponse> {
        return adminFetch<GetQuotationVersionsResponse>(
            ADMIN_ENDPOINTS.quotations.versions(quotationId),
        );
    },

    getVersion(
        quotationId: string,
        versionId: string,
    ): Promise<GetQuotationVersionResponse> {
        return adminFetch<GetQuotationVersionResponse>(
            ADMIN_ENDPOINTS.quotations.version(quotationId, versionId),
        );
    },

    getVersionPdfBlob(
        quotationId: string,
        versionId: string,
    ): Promise<Blob> {
        return adminFetch<Blob>(
            ADMIN_ENDPOINTS.quotations.versionPdf(quotationId, versionId),
            { responseType: "blob" },
        );
    },

    getAccessTokens(
        quotationId: string,
    ): Promise<GetQuotationAccessTokensResponse> {
        return adminFetch<GetQuotationAccessTokensResponse>(
            ADMIN_ENDPOINTS.quotations.accessTokens(quotationId),
        );
    },

    createAccessToken(
        quotationId: string,
    ): Promise<CreateQuotationAccessTokenResponse> {
        return adminFetch<CreateQuotationAccessTokenResponse>(
            ADMIN_ENDPOINTS.quotations.accessTokens(quotationId),
            { method: "POST" },
        );
    },

    revokeAccessToken(quotationId: string, tokenId: string): Promise<void> {
        return adminFetch<void>(
            ADMIN_ENDPOINTS.quotations.accessToken(quotationId, tokenId),
            { method: "DELETE" },
        );
    },

    revokeAllAccessTokens(quotationId: string): Promise<void> {
        return adminFetch<void>(
            ADMIN_ENDPOINTS.quotations.accessTokens(quotationId),
            { method: "DELETE" },
        );
    },

    getActivities(
        quotationId: string,
    ): Promise<GetQuotationActivitiesResponse> {
        return adminFetch<GetQuotationActivitiesResponse>(
            ADMIN_ENDPOINTS.quotations.activities(quotationId),
        );
    },
};
