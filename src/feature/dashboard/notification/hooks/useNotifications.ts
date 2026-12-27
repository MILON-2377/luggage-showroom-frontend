"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import {
    createNotification,
    getEmailOutboxById,
    getEmailOutboxStats,
    getNotificationById,
    getNotificationRecipientStats,
    getNotificationStats,
    listEmailOutbox,
    listNotificationRecipients,
    listNotifications,
    retryEmailOutbox,
    retryFailedNotificationRecipients,
    updateNotification,
} from "../api/notification.api";
import type {
    AdminEmailOutboxListParams,
    AdminNotificationListParams,
    CreateNotificationRequest,
    UpdateNotificationRequest,
} from "../types/notification.types";

export function useNotificationList(params: AdminNotificationListParams = {}) {
    return useQuery({
        queryKey: queryKeys.admin.notificationList(params),
        queryFn: ({ signal }) => listNotifications(params, signal),
        staleTime: 15_000,
    });
}

export function useNotificationStats() {
    return useQuery({
        queryKey: queryKeys.admin.notificationStats(),
        queryFn: ({ signal }) => getNotificationStats(signal),
        staleTime: 15_000,
    });
}

export function useNotificationDetail(notificationId: string | null) {
    return useQuery({
        queryKey: queryKeys.admin.notification(notificationId ?? ""),
        queryFn: ({ signal }) => getNotificationById(notificationId!, signal),
        enabled: Boolean(notificationId),
    });
}

export function useNotificationRecipients(
    notificationId: string | null,
    params: { page?: number; page_size?: number } = {},
) {
    return useQuery({
        queryKey: queryKeys.admin.notificationRecipients(notificationId ?? "", params),
        queryFn: ({ signal }) =>
            listNotificationRecipients(notificationId!, params, signal),
        enabled: Boolean(notificationId),
    });
}

export function useNotificationRecipientStats(notificationId: string | null) {
    return useQuery({
        queryKey: queryKeys.admin.notificationRecipientStats(notificationId ?? ""),
        queryFn: ({ signal }) =>
            getNotificationRecipientStats(notificationId!, signal),
        enabled: Boolean(notificationId),
    });
}

export function useCreateNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateNotificationRequest) =>
            createNotification(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.notifications(),
            });
        },
    });
}

export function useUpdateNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            notificationId,
            payload,
        }: {
            notificationId: string;
            payload: UpdateNotificationRequest;
        }) => updateNotification(notificationId, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.notification(variables.notificationId),
            });
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.notificationList(),
            });
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.notificationStats(),
            });
        },
    });
}

export function useRetryFailedNotificationRecipients() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (notificationId: string) =>
            retryFailedNotificationRecipients(notificationId),
        onSuccess: (_data, notificationId) => {
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.notificationRecipients(notificationId),
            });
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.notificationRecipientStats(notificationId),
            });
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.notificationStats(),
            });
        },
    });
}

export function useEmailOutboxList(params: AdminEmailOutboxListParams = {}) {
    return useQuery({
        queryKey: queryKeys.admin.emailOutboxList(params),
        queryFn: ({ signal }) => listEmailOutbox(params, signal),
        staleTime: 15_000,
    });
}

export function useEmailOutboxStats() {
    return useQuery({
        queryKey: queryKeys.admin.emailOutboxStats(),
        queryFn: ({ signal }) => getEmailOutboxStats(signal),
        staleTime: 15_000,
    });
}

export function useEmailOutboxDetail(emailOutboxId: string | null) {
    return useQuery({
        queryKey: queryKeys.admin.emailOutboxDetail(emailOutboxId ?? ""),
        queryFn: ({ signal }) => getEmailOutboxById(emailOutboxId!, signal),
        enabled: Boolean(emailOutboxId),
    });
}

export function useRetryEmailOutbox() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (emailOutboxId: string) => retryEmailOutbox(emailOutboxId),
        onSuccess: (_data, emailOutboxId) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.emailOutboxDetail(emailOutboxId),
            });
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.emailOutboxList(),
            });
            void queryClient.invalidateQueries({
                queryKey: queryKeys.admin.emailOutboxStats(),
            });
        },
    });
}