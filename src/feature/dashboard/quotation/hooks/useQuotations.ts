"use client";

import {
    keepPreviousData,
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { quotationApi } from "../api/quotation.api";
import type {
    CancelQuotationRequest,
    CreateQuotationRequest,
    CreateQuotationVersionRequest,
    ExtendQuotationValidityRequest,
    ListQuotationsParams,
    UpdateQuotationRequest,
    UpdateQuotationVersionRequest,
} from "../types/quotation.types";

export const quotationQueryKeys = {
    all: ["admin", "quotations"] as const,
    lists: () => [...quotationQueryKeys.all, "list"] as const,
    list: (params: ListQuotationsParams) =>
        [...quotationQueryKeys.lists(), params] as const,
    stats: () => [...quotationQueryKeys.all, "stats"] as const,
    details: () => [...quotationQueryKeys.all, "detail"] as const,
    detail: (quotationId: string) =>
        [...quotationQueryKeys.details(), quotationId] as const,
    byInquiry: (inquiryId: string) =>
        [...quotationQueryKeys.all, "inquiry", inquiryId] as const,
    versions: (quotationId: string) =>
        [...quotationQueryKeys.all, "versions", quotationId] as const,
    version: (quotationId: string, versionId: string) =>
        [...quotationQueryKeys.versions(quotationId), versionId] as const,
    accessTokens: (quotationId: string) =>
        [...quotationQueryKeys.all, "access-tokens", quotationId] as const,
    activities: (quotationId: string) =>
        [...quotationQueryKeys.all, "activity", quotationId] as const,
};

export function useQuotationsPageQuery(params: ListQuotationsParams = {}) {
    return useQuery({
        queryKey: quotationQueryKeys.list(params),
        queryFn: () => quotationApi.list(params),
        placeholderData: keepPreviousData,
    });
}

export function useQuotationStatsQuery() {
    return useQuery({
        queryKey: quotationQueryKeys.stats(),
        queryFn: () => quotationApi.getStats(),
    });
}

export function useQuotationDetailQuery(quotationId: string) {
    return useQuery({
        queryKey: quotationQueryKeys.detail(quotationId),
        queryFn: () => quotationApi.getById(quotationId),
        enabled: Boolean(quotationId),
    });
}

export function useQuotationsByInquiryQuery(inquiryId: string) {
    return useQuery({
        queryKey: quotationQueryKeys.byInquiry(inquiryId),
        queryFn: () => quotationApi.getByInquiryId(inquiryId),
        enabled: Boolean(inquiryId),
    });
}

export function useQuotationVersionsQuery(quotationId: string) {
    return useQuery({
        queryKey: quotationQueryKeys.versions(quotationId),
        queryFn: () => quotationApi.getVersions(quotationId),
        enabled: Boolean(quotationId),
    });
}

export function useQuotationVersionQuery(quotationId: string, versionId: string) {
    return useQuery({
        queryKey: quotationQueryKeys.version(quotationId, versionId),
        queryFn: () => quotationApi.getVersion(quotationId, versionId),
        enabled: Boolean(quotationId) && Boolean(versionId),
    });
}

export function useQuotationAccessTokensQuery(quotationId: string) {
    return useQuery({
        queryKey: quotationQueryKeys.accessTokens(quotationId),
        queryFn: () => quotationApi.getAccessTokens(quotationId),
        enabled: Boolean(quotationId),
    });
}

export function useQuotationActivitiesQuery(quotationId: string) {
    return useQuery({
        queryKey: quotationQueryKeys.activities(quotationId),
        queryFn: () => quotationApi.getActivities(quotationId),
        enabled: Boolean(quotationId),
    });
}

export function useCreateQuotationMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateQuotationRequest) =>
            quotationApi.create(payload),
        onSuccess: (created) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.stats(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.byInquiry(created.inquiry_id),
            });
        },
    });
}

export function useUpdateQuotationMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UpdateQuotationRequest) =>
            quotationApi.update(quotationId, payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.detail(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
        },
    });
}

export function useDeleteQuotationMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (quotationId: string) => quotationApi.delete(quotationId),
        onSuccess: (_data, quotationId) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            queryClient.removeQueries({
                queryKey: quotationQueryKeys.detail(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.stats(),
            });
        },
    });
}

export function useRestoreQuotationMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (quotationId: string) => quotationApi.restore(quotationId),
        onSuccess: (_data, quotationId) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.detail(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.stats(),
            });
        },
    });
}

export function useSendQuotationMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => quotationApi.send(quotationId),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.detail(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.stats(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.activities(quotationId),
            });
        },
    });
}

export function useExtendQuotationValidityMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ExtendQuotationValidityRequest) =>
            quotationApi.extendValidity(quotationId, payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.detail(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.stats(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.activities(quotationId),
            });
        },
    });
}

export function useCancelQuotationMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload?: CancelQuotationRequest) =>
            quotationApi.cancel(quotationId, payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.detail(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.stats(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.activities(quotationId),
            });
        },
    });
}

export function useCreateQuotationVersionMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateQuotationVersionRequest) =>
            quotationApi.createVersion(quotationId, payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.detail(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.versions(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.activities(quotationId),
            });
        },
    });
}

export function useUpdateCurrentQuotationVersionMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UpdateQuotationVersionRequest) =>
            quotationApi.updateCurrentVersion(quotationId, payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.detail(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.versions(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.activities(quotationId),
            });
        },
    });
}

export function useCreateQuotationAccessTokenMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => quotationApi.createAccessToken(quotationId),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.accessTokens(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.activities(quotationId),
            });
        },
    });
}

export function useRevokeQuotationAccessTokenMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (tokenId: string) =>
            quotationApi.revokeAccessToken(quotationId, tokenId),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.accessTokens(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.activities(quotationId),
            });
        },
    });
}

export function useRevokeAllQuotationAccessTokensMutation(quotationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => quotationApi.revokeAllAccessTokens(quotationId),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.accessTokens(quotationId),
            });
            void queryClient.invalidateQueries({
                queryKey: quotationQueryKeys.activities(quotationId),
            });
        },
    });
}