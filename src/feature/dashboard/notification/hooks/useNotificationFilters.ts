"use client";

import { useState } from "react";

import type {
    AdminNotificationListParams,
    NotificationChannel,
    NotificationPriority,
    NotificationStatus,
    NotificationType,
} from "../types/notification.types";

export function useNotificationFilters(initialPageSize = 20) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<NotificationStatus | "">("");
    const [notificationType, setNotificationType] = useState<NotificationType | "">("");
    const [channel, setChannel] = useState<NotificationChannel | "">("");
    const [priority, setPriority] = useState<NotificationPriority | "">("");
    const [page, setPage] = useState(1);

    const params: AdminNotificationListParams = {
        page,
        page_size: initialPageSize,
        search: search.trim() || null,
        status: status || null,
        notification_type: notificationType || null,
        channel: channel || null,
        priority: priority || null,
    };

    function resetFilters() {
        setSearch("");
        setStatus("");
        setNotificationType("");
        setChannel("");
        setPriority("");
        setPage(1);
    }

    return {
        search,
        setSearch: (value: string) => {
            setSearch(value);
            setPage(1);
        },
        status,
        setStatus: (value: NotificationStatus | "") => {
            setStatus(value);
            setPage(1);
        },
        notificationType,
        setNotificationType: (value: NotificationType | "") => {
            setNotificationType(value);
            setPage(1);
        },
        channel,
        setChannel: (value: NotificationChannel | "") => {
            setChannel(value);
            setPage(1);
        },
        priority,
        setPriority: (value: NotificationPriority | "") => {
            setPriority(value);
            setPage(1);
        },
        page,
        setPage,
        params,
        resetFilters,
    };
}