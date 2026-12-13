import type {
    QuotationSortBy,
    QuotationStatus,
    SortOrder,
} from "../types/quotation.types";

export const QUOTATION_STATUSES: readonly QuotationStatus[] = [
    "draft",
    "sent",
    "accepted",
    "rejected",
    "expired",
    "cancelled",
] as const;

export const QUOTATION_STATUS_LABELS: Record<QuotationStatus, string> = {
    draft: "Draft",
    sent: "Sent",
    accepted: "Accepted",
    rejected: "Rejected",
    expired: "Expired",
    cancelled: "Cancelled",
};

export const QUOTATION_STATUS_BADGE_CLASSES: Record<QuotationStatus, string> = {
    draft: "border-zinc-500/30 bg-zinc-500/15 text-zinc-300",
    sent: "border-sky-500/30 bg-sky-500/15 text-sky-300",
    accepted: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
    rejected: "border-rose-500/30 bg-rose-500/15 text-rose-300",
    expired: "border-amber-500/30 bg-amber-500/15 text-amber-300",
    cancelled: "border-neutral-500/30 bg-neutral-500/15 text-neutral-400",
};

export const QUOTATION_STATUS_FILTER_OPTIONS = [
    { value: "", label: "All Statuses" },
    ...QUOTATION_STATUSES.map((status) => ({
        value: status,
        label: QUOTATION_STATUS_LABELS[status],
    })),
];

export const QUOTATION_SORT_BY_OPTIONS: {
    value: QuotationSortBy;
    label: string;
}[] = [
    { value: "created_at", label: "Created Date" },
    { value: "updated_at", label: "Updated Date" },
    { value: "valid_until", label: "Valid Until" },
    { value: "quotation_number", label: "Quotation #" },
];

export const QUOTATION_SORT_ORDER_OPTIONS: {
    value: SortOrder;
    label: string;
}[] = [
    { value: "desc", label: "Descending" },
    { value: "asc", label: "Ascending" },
];