"use client";

import {
    keepPreviousData,
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { inquiryApi } from "../api/inquiry.api";
import type {
    AssignInquiryRequest,
    InquiryDetailResponse,
    ListInquiriesParams,
    UpdateInquiryStatusRequest,
} from "../types/inquiry.types";

export const inquiryQueryKeys = {
    all: ["admin", "inquiries"] as const,
    lists: () => [...inquiryQueryKeys.all, "list"] as const,
    list: (params: ListInquiriesParams) =>
        [...inquiryQueryKeys.lists(), params] as const,
    summary: () => [...inquiryQueryKeys.all, "summary"] as const,
    details: () => [...inquiryQueryKeys.all, "detail"] as const,
    detail: (inquiryId: string) =>
        [...inquiryQueryKeys.details(), inquiryId] as const,
};

export function useInquiriesPageQuery(params: ListInquiriesParams) {
    return useQuery({
        queryKey: inquiryQueryKeys.list(params),
        queryFn: () => inquiryApi.list(params),
        placeholderData: keepPreviousData,
    });
}

export function useInquirySummaryQuery() {
    return useQuery({
        queryKey: inquiryQueryKeys.summary(),
        queryFn: () => inquiryApi.getSummary(),
    });
}

export function useInquiryDetailQuery(inquiryId: string) {
    return useQuery({
        queryKey: inquiryQueryKeys.detail(inquiryId),
        queryFn: () => inquiryApi.getById(inquiryId),
        enabled: Boolean(inquiryId),
    });
}

export function useUpdateInquiryStatusMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            inquiryId,
            payload,
        }: {
            inquiryId: string;
            payload: UpdateInquiryStatusRequest;
        }) => inquiryApi.updateStatus(inquiryId, payload),
        onSuccess: (updated: InquiryDetailResponse) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            queryClient.setQueryData(
                inquiryQueryKeys.detail(updated.inquiry_id),
                updated,
            );
            void queryClient.invalidateQueries({
                queryKey: inquiryQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: inquiryQueryKeys.summary(),
            });
        },
    });
}

export function useAssignInquiryMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            inquiryId,
            payload,
        }: {
            inquiryId: string;
            payload: AssignInquiryRequest;
        }) => inquiryApi.assign(inquiryId, payload),
        onSuccess: (updated: InquiryDetailResponse) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            queryClient.setQueryData(
                inquiryQueryKeys.detail(updated.inquiry_id),
                updated,
            );
            void queryClient.invalidateQueries({
                queryKey: inquiryQueryKeys.lists(),
            });
        },
    });
}

export function useDeleteInquiryMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (inquiryId: string) => inquiryApi.delete(inquiryId),
        onSuccess: (_data, inquiryId) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            queryClient.removeQueries({
                queryKey: inquiryQueryKeys.detail(inquiryId),
            });
            void queryClient.invalidateQueries({
                queryKey: inquiryQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: inquiryQueryKeys.summary(),
            });
        },
    });
}

export function useRestoreInquiryMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (inquiryId: string) => inquiryApi.restore(inquiryId),
        onSuccess: (restored: InquiryDetailResponse) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            queryClient.setQueryData(
                inquiryQueryKeys.detail(restored.inquiry_id),
                restored,
            );
            void queryClient.invalidateQueries({
                queryKey: inquiryQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: inquiryQueryKeys.summary(),
            });
        },
    });
}


export function useInquiryAttachmentDownload() {
    function getDownloadUrl(inquiryId: string, attachmentId: string): string {
        return inquiryApi.getAttachmentDownloadUrl(inquiryId, attachmentId);
    }

    function triggerDownload(inquiryId: string, attachmentId: string): void {
        const url = inquiryApi.getAttachmentDownloadUrl(inquiryId, attachmentId);
        window.open(url, "_blank", "noopener,noreferrer");
    }

    return {
        getDownloadUrl,
        triggerDownload,
    };
}