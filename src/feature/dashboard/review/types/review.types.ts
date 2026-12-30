export type ReviewStatus = "pending" | "approved" | "rejected";

export type ReviewSource = "public_form" | "admin";

export type ReviewSortBy = "created_at" | "display_order" | "rating";

export type ReviewSortOrder = "asc" | "desc";

export type PaginationMetadata = {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
    has_previous: boolean;
    has_next: boolean;
};

export type PaginatedResponse<T> = {
    items: T[];
    pagination: PaginationMetadata;
};

export type AdminReviewResponse = {
    review_id: string;
    reviewer_name: string;
    company_name: string | null;
    country: string | null;
    reviewer_email: string | null;
    avatar_media_id: string | null;
    rating: number;
    title: string | null;
    message: string;
    status: ReviewStatus;
    rejection_reason: string | null;
    approved_at: string | null;
    approved_by: string | null;
    rejected_at: string | null;
    rejected_by: string | null;
    is_featured: boolean;
    display_order: number;
    source: ReviewSource;
    created_by: string | null;
    updated_by: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
};

export type AdminReviewListResponse = PaginatedResponse<AdminReviewResponse>;

export type ReviewStatsResponse = {
    total_reviews: number;
    pending_count: number;
    approved_count: number;
    rejected_count: number;
    featured_count: number;
};

export type ListAdminReviewsParams = {
    page?: number;
    page_size?: number;
    search?: string | null;
    status?: ReviewStatus | null;
    source?: ReviewSource | null;
    rating?: number | null;
    is_featured?: boolean | null;
    created_from?: string | null;
    created_to?: string | null;
    include_deleted?: boolean;
    sort_by?: ReviewSortBy;
    sort_order?: ReviewSortOrder;
};

export type CreateReviewRequest = {
    reviewer_name: string;
    company_name?: string | null;
    country?: string | null;
    reviewer_email?: string | null;
    avatar_media_id?: string | null;
    rating: number;
    title?: string | null;
    message: string;
    is_featured?: boolean;
    display_order?: number;
};

export type UpdateReviewRequest = {
    reviewer_name?: string | null;
    company_name?: string | null;
    country?: string | null;
    reviewer_email?: string | null;
    avatar_media_id?: string | null;
    rating?: number | null;
    title?: string | null;
    message?: string | null;
    display_order?: number | null;
};

export type RejectReviewRequest = {
    reason?: string | null;
};

export type SetReviewFeaturedRequest = {
    is_featured: boolean;
};

export type ReviewOrderItemRequest = {
    review_id: string;
    display_order: number;
};

export type ReorderReviewsRequest = {
    items: ReviewOrderItemRequest[];
};

export type ReorderReviewsResponse = {
    updated_count: number;
};

export type ReviewStatusResponse = {
    review_id: string;
    status: ReviewStatus;
    is_featured: boolean;
};

export type RestoreReviewResponse = {
    review_id: string;
    restored_at: string;
};