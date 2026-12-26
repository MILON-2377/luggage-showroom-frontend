export type NotificationType =
    | "inquiry_received"
    | "inquiry_assigned"
    | "quotation_sent"
    | "quotation_accepted"
    | "quotation_expiring"
    | "payment_received"
    | "payment_failed"
    | "refund_processed"
    | "security_alert"
    | "system";

export type NotificationStatus =
    | "pending"
    | "scheduled"
    | "sent"
    | "failed"
    | "cancelled";

export type NotificationPriority =
    | "low"
    | "normal"
    | "high"
    | "urgent";

export type NotificationDeliveryStatus =
    | "pending"
    | "delivered"
    | "failed"
    | "skipped";

export type NotificationChannel =
    | "in_app"
    | "email"
    | "sms"
    | "webhook";

export type EmailOutboxStatus =
    | "pending"
    | "processing"
    | "sent"
    | "failed";

export type NotificationPaginationMetadata = {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
    has_previous: boolean;
    has_next: boolean;
};

export type AdminNotificationItemResponse = {
    notification_id: string;
    title: string;
    message: string;
    notification_type: NotificationType;
    resource_type: string | null;
    resource_id: string | null;
    channel: NotificationChannel;
    priority: NotificationPriority;
    status: NotificationStatus;
    created_by: string | null;
    scheduled_at: string | null;
    sent_at: string | null;
    created_at: string;
    updated_at: string;
};

export type AdminNotificationListResponse = {
    items: AdminNotificationItemResponse[];
    pagination: NotificationPaginationMetadata;
};

export type AdminNotificationListParams = {
    page?: number;
    page_size?: number;
    search?: string | null;
    status?: NotificationStatus | null;
    notification_type?: NotificationType | null;
    channel?: NotificationChannel | null;
    priority?: NotificationPriority | null;
    created_from?: string | null;
    created_to?: string | null;
};

export type NotificationStatsResponse = {
    total_notifications: number;
    pending_count: number;
    scheduled_count: number;
    sent_count: number;
    failed_count: number;
    cancelled_count: number;
};

export type CreateNotificationRequest = {
    title: string;
    message: string;
    notification_type: NotificationType;
    recipient_ids: string[];
    resource_type?: string | null;
    resource_id?: string | null;
    channel?: NotificationChannel;
    priority?: NotificationPriority;
    scheduled_at?: string | null;
};

export type UpdateNotificationRequest = {
    title?: string | null;
    message?: string | null;
    priority?: NotificationPriority | null;
};

export type AdminNotificationRecipientItemResponse = {
    recipient_id: string;
    admin_user_id: string;
    email: string;
    display_name: string | null;
    delivery_status: NotificationDeliveryStatus;
    read_at: string | null;
    delivered_at: string | null;
    failed_at: string | null;
    failure_reason: string | null;
    created_at: string;
};

export type AdminNotificationRecipientListResponse = {
    items: AdminNotificationRecipientItemResponse[];
    pagination: NotificationPaginationMetadata;
};

export type NotificationRecipientStatsResponse = {
    total_recipients: number;
    pending_count: number;
    delivered_count: number;
    failed_count: number;
    skipped_count: number;
};

export type RetryFailedNotificationRecipientsResponse = {
    retried_count: number;
};

export type AdminEmailOutboxItemResponse = {
    email_outbox_id: string;
    provider: string;
    status: EmailOutboxStatus;
    attempt_count: number;
    max_attempts: number;
    next_attempt_at: string;
    locked_at: string | null;
    sent_at: string | null;
    failed_at: string | null;
    provider_message_id: string | null;
    last_error: string | null;
    created_at: string;
    updated_at: string;
};

export type AdminEmailOutboxListResponse = {
    items: AdminEmailOutboxItemResponse[];
    pagination: NotificationPaginationMetadata;
};

export type AdminEmailOutboxListParams = {
    page?: number;
    page_size?: number;
    status?: EmailOutboxStatus | null;
    provider?: string | null;
    created_from?: string | null;
    created_to?: string | null;
};

export type RetryEmailOutboxResponse = {
    email_outbox_id: string;
    status: EmailOutboxStatus;
    attempt_count: number;
    next_attempt_at: string;
};

export type EmailOutboxStatsResponse = {
    pending_count: number;
    processing_count: number;
    sent_count: number;
    failed_count: number;
};