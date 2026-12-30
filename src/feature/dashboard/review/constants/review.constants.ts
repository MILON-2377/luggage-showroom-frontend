import type {
    ReviewSource,
    ReviewSortBy,
    ReviewSortOrder,
    ReviewStatus,
} from "../types/review.types";

export const REVIEW_STATUSES: readonly ReviewStatus[] = [
    "pending",
    "approved",
    "rejected",
] as const;

export const REVIEW_STATUS_LABELS: Record<ReviewStatus, string> = {
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
};

export const REVIEW_STATUS_BADGE_CLASSES: Record<ReviewStatus, string> = {
    pending: "border-amber-500/35 bg-amber-500/15 text-amber-300",
    approved: "border-emerald-500/35 bg-emerald-500/15 text-emerald-300",
    rejected: "border-red-500/35 bg-red-500/15 text-red-300",
};

export const REVIEW_SOURCES: readonly ReviewSource[] = [
    "public_form",
    "admin",
] as const;

export const REVIEW_SOURCE_LABELS: Record<ReviewSource, string> = {
    public_form: "Public Form",
    admin: "Admin",
};

export const REVIEW_SORT_BY_OPTIONS: ReadonlyArray<{
    label: string;
    value: ReviewSortBy;
}> = [
    { label: "Created Date", value: "created_at" },
    { label: "Display Order", value: "display_order" },
    { label: "Rating", value: "rating" },
] as const;

export const REVIEW_SORT_ORDER_OPTIONS: ReadonlyArray<{
    label: string;
    value: ReviewSortOrder;
}> = [
    { label: "Descending", value: "desc" },
    { label: "Ascending", value: "asc" },
] as const;

export const REVIEW_STATUS_FILTER_OPTIONS: ReadonlyArray<{
    label: string;
    value: ReviewStatus | "";
}> = [
    { label: "All Statuses", value: "" },
    ...REVIEW_STATUSES.map((status) => ({
        label: REVIEW_STATUS_LABELS[status],
        value: status,
    })),
] as const;

export const REVIEW_SOURCE_FILTER_OPTIONS: ReadonlyArray<{
    label: string;
    value: ReviewSource | "";
}> = [
    { label: "All Sources", value: "" },
    ...REVIEW_SOURCES.map((source) => ({
        label: REVIEW_SOURCE_LABELS[source],
        value: source,
    })),
] as const;