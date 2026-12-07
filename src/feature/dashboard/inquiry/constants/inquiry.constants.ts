import type { SelectOption } from "@/src/feature/common/components";

import type { InquirySource, InquiryStatus } from "../types/inquiry.types";

export const INQUIRY_STATUSES: readonly InquiryStatus[] = [
    "new",
    "in_progress",
    "quoted",
    "won",
    "lost",
    "spam",
    "closed",
] as const;

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
    new: "New",
    in_progress: "In Progress",
    quoted: "Quoted",
    won: "Won",
    lost: "Lost",
    spam: "Spam",
    closed: "Closed",
};

export const INQUIRY_STATUS_BADGE_CLASSES: Record<InquiryStatus, string> = {
    new: "border-[#e2c387]/45 bg-[#e2c387]/15 text-[#e2c387]",
    in_progress: "border-sky-500/35 bg-sky-500/10 text-sky-300",
    quoted: "border-indigo-500/35 bg-indigo-500/10 text-indigo-300",
    won: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
    lost: "border-amber-500/35 bg-amber-500/10 text-amber-300",
    spam: "border-red-500/35 bg-red-500/10 text-red-400",
    closed: "border-[var(--border)] bg-black/20 text-[var(--muted-foreground)]",
};

export const INQUIRY_SOURCE_LABELS: Record<InquirySource, string> = {
    contact_form: "Contact Form",
    product_page: "Product Page",
    email: "Email",
    phone: "Phone",
    trade_show: "Trade Show",
    other: "Other",
};

export const INQUIRY_STATUS_FILTER_OPTIONS: readonly SelectOption[] = [
    { label: "All Statuses", value: "" },
    ...INQUIRY_STATUSES.map((status) => ({
        label: INQUIRY_STATUS_LABELS[status],
        value: status,
    })),
];

export const INQUIRY_SOURCE_FILTER_OPTIONS: readonly SelectOption[] = [
    { label: "All Sources", value: "" },
    { label: "Contact Form", value: "contact_form" },
    { label: "Product Page", value: "product_page" },
    { label: "Email", value: "email" },
    { label: "Phone", value: "phone" },
    { label: "Trade Show", value: "trade_show" },
    { label: "Other", value: "other" },
];

export const INQUIRY_ASSIGNMENT_FILTER_OPTIONS: readonly SelectOption[] = [
    { label: "All Assignments", value: "" },
    { label: "Unassigned Only", value: "unassigned" },
];

export const INQUIRY_ATTACHMENT_FILTER_OPTIONS: readonly SelectOption[] = [
    { label: "All Attachments", value: "" },
    { label: "Has Attachments", value: "true" },
    { label: "No Attachments", value: "false" },
];