import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    AdminEmailOutboxItemResponse,
    AdminEmailOutboxListParams,
    AdminEmailOutboxListResponse,
    AdminNotificationItemResponse,
    AdminNotificationListParams,
    AdminNotificationListResponse,
    AdminNotificationRecipientListResponse,
    CreateNotificationRequest,
    EmailOutboxStatsResponse,
    NotificationRecipientStatsResponse,
    NotificationStatsResponse,
    RetryEmailOutboxResponse,
    RetryFailedNotificationRecipientsResponse,
    UpdateNotificationRequest,
} from "../types/notification.types";

function buildQueryString(params: Record<string, string | number | null | undefined>): string {
    const searchParams = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null) {
            continue;
        }
        const trimmed = String(value).trim();
        if (!trimmed) {
            continue;
        }
        searchParams.set(key, trimmed);
    }

    const query = searchParams.toString();
    return query ? `?${query}` : "";
}

export function listNotifications(
    params: AdminNotificationListParams = {},
    signal?: AbortSignal,
): Promise<AdminNotificationListResponse> {
    const qs = buildQueryString({
        page: params.page,
        page_size: params.page_size,
        search: params.search,
        status: params.status,
        notification_type: params.notification_type,
        channel: params.channel,
        priority: params.priority,
        created_from: params.created_from,
        created_to: params.created_to,
    });

    return adminFetch<AdminNotificationListResponse>(
        `${ADMIN_ENDPOINTS.notifications.list}${qs}`,
        { method: "GET", signal },
    );
}

export function createNotification(
    payload: CreateNotificationRequest,
    signal?: AbortSignal,
): Promise<AdminNotificationItemResponse> {
    return adminFetch<AdminNotificationItemResponse>(
        ADMIN_ENDPOINTS.notifications.list,
        {
            method: "POST",
            body: JSON.stringify(payload),
            signal,
        },
    );
}

export function getNotificationById(
    notificationId: string,
    signal?: AbortSignal,
): Promise<AdminNotificationItemResponse> {
    return adminFetch<AdminNotificationItemResponse>(
        ADMIN_ENDPOINTS.notifications.detail(notificationId),
        { method: "GET", signal },
    );
}

export function updateNotification(
    notificationId: string,
    payload: UpdateNotificationRequest,
    signal?: AbortSignal,
): Promise<AdminNotificationItemResponse> {
    return adminFetch<AdminNotificationItemResponse>(
        ADMIN_ENDPOINTS.notifications.detail(notificationId),
        {
            method: "PATCH",
            body: JSON.stringify(payload),
            signal,
        },
    );
}

export function getNotificationStats(
    signal?: AbortSignal,
): Promise<NotificationStatsResponse> {
    return adminFetch<NotificationStatsResponse>(
        ADMIN_ENDPOINTS.notifications.stats,
        { method: "GET", signal },
    );
}

export function listNotificationRecipients(
    notificationId: string,
    params: { page?: number; page_size?: number } = {},
    signal?: AbortSignal,
): Promise<AdminNotificationRecipientListResponse> {
    const qs = buildQueryString({
        page: params.page,
        page_size: params.page_size,
    });

    return adminFetch<AdminNotificationRecipientListResponse>(
        `${ADMIN_ENDPOINTS.notifications.recipients(notificationId)}${qs}`,
        { method: "GET", signal },
    );
}

export function getNotificationRecipientStats(
    notificationId: string,
    signal?: AbortSignal,
): Promise<NotificationRecipientStatsResponse> {
    return adminFetch<NotificationRecipientStatsResponse>(
        ADMIN_ENDPOINTS.notifications.recipientStats(notificationId),
        { method: "GET", signal },
    );
}

export function retryFailedNotificationRecipients(
    notificationId: string,
    signal?: AbortSignal,
): Promise<RetryFailedNotificationRecipientsResponse> {
    return adminFetch<RetryFailedNotificationRecipientsResponse>(
        ADMIN_ENDPOINTS.notifications.retryFailedRecipients(notificationId),
        { method: "POST", signal },
    );
}

export function listEmailOutbox(
    params: AdminEmailOutboxListParams = {},
    signal?: AbortSignal,
): Promise<AdminEmailOutboxListResponse> {
    const qs = buildQueryString({
        page: params.page,
        page_size: params.page_size,
        status: params.status,
        provider: params.provider,
        created_from: params.created_from,
        created_to: params.created_to,
    });

    return adminFetch<AdminEmailOutboxListResponse>(
        `${ADMIN_ENDPOINTS.notifications.emailOutbox.list}${qs}`,
        { method: "GET", signal },
    );
}

export function getEmailOutboxStats(
    signal?: AbortSignal,
): Promise<EmailOutboxStatsResponse> {
    return adminFetch<EmailOutboxStatsResponse>(
        ADMIN_ENDPOINTS.notifications.emailOutbox.stats,
        { method: "GET", signal },
    );
}

export function getEmailOutboxById(
    emailOutboxId: string,
    signal?: AbortSignal,
): Promise<AdminEmailOutboxItemResponse> {
    return adminFetch<AdminEmailOutboxItemResponse>(
        ADMIN_ENDPOINTS.notifications.emailOutbox.detail(emailOutboxId),
        { method: "GET", signal },
    );
}

export function retryEmailOutbox(
    emailOutboxId: string,
    signal?: AbortSignal,
): Promise<RetryEmailOutboxResponse> {
    return adminFetch<RetryEmailOutboxResponse>(
        ADMIN_ENDPOINTS.notifications.emailOutbox.retry(emailOutboxId),
        { method: "POST", signal },
    );
}