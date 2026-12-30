export type QuotationStatus =
    | "draft"
    | "sent"
    | "accepted"
    | "rejected"
    | "expired"
    | "cancelled";

export type ActivityAction =
    | "created"
    | "version_created"
    | "current_version_changed"
    | "sent"
    | "resent"
    | "viewed"
    | "validity_extended"
    | "token_created"
    | "token_revoked"
    | "accepted"
    | "rejected"
    | "change_requested"
    | "cancelled"
    | "expired"
    | "deleted"
    | "restored";

export type ActivityActorType =
    | "admin"
    | "super_admin"
    | "customer"
    | "system";

export type QuotationSortBy =
    | "created_at"
    | "updated_at"
    | "valid_until"
    | "quotation_number";

export type SortOrder = "asc" | "desc";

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

export type ListQuotationsParams = {
    page?: number;
    page_size?: number;
    search?: string | null;
    status?: QuotationStatus | null;
    inquiry_id?: string | null;
    created_from?: string | null;
    created_to?: string | null;
    expiring_within_days?: number | null;
    include_deleted?: boolean;
    sort_by?: QuotationSortBy;
    sort_order?: SortOrder;
};

export type CreateQuotationRequest = {
    inquiry_id: string;
    valid_until?: string | null;
};

export type CreateQuotationResponse = {
    quotation_id: string;
    inquiry_id: string;
    quotation_number: string;
    status: QuotationStatus;
    valid_until: string | null;
};

export type QuotationInquiryResponse = {
    inquiry_id: string;
    inquiry_number: string;
    customer_name: string;
    company_name: string | null;
    email: string;
    phone: string | null;
    country: string | null;
    subject: string | null;
    message: string;
};

export type QuotationItemResponse = {
    item_id: string;
    product_id: string | null;
    product_variant_id: string | null;
    product_name: string;
    product_code: string | null;
    description: string | null;
    quantity: number;
    unit_price: string | number;
    discount_amount: string | number;
    total_price: string | number;
    specifications: Record<string, unknown> | null;
};

export type QuotationVersionResponse = {
    version_id: string;
    version_number: number;
    subtotal: string | number;
    discount_amount: string | number;
    shipping_cost: string | number;
    tax_amount: string | number;
    total_amount: string | number;
    currency: string;
    payment_terms: string | null;
    delivery_terms: string | null;
    notes: string | null;
    created_at: string;
    items: QuotationItemResponse[];
};

export type QuotationDetailResponse = {
    quotation_id: string;
    inquiry: QuotationInquiryResponse;
    quotation_number: string;
    status: QuotationStatus;
    valid_until: string | null;
    current_version: QuotationVersionResponse | null;
    created_at: string;
    updated_at: string;
};

export type CreateQuotationVersionItemRequest = {
    product_id?: string | null;
    product_variant_id?: string | null;
    product_name: string;
    product_code?: string | null;
    description?: string | null;
    quantity: number;
    unit_price: string | number;
    discount_amount?: string | number;
    specifications?: Record<string, unknown> | null;
};

export type CreateQuotationVersionRequest = {
    currency?: string;
    discount_amount?: string | number;
    shipping_cost?: string | number;
    tax_amount?: string | number;
    payment_terms?: string | null;
    delivery_terms?: string | null;
    notes?: string | null;
    items: CreateQuotationVersionItemRequest[];
};

export type CreateQuotationVersionResponse = {
    quotation_id: string;
    version_id: string;
    version_number: number;
    subtotal: string | number;
    discount_amount: string | number;
    shipping_cost: string | number;
    tax_amount: string | number;
    total_amount: string | number;
    currency: string;
};

export type UpdateQuotationVersionRequest = CreateQuotationVersionRequest;
export type UpdateQuotationVersionResponse = CreateQuotationVersionResponse;

export type SendQuotationResponse = {
    quotation_id: string;
    quotation_number: string;
    recipient_email: string;
    status: QuotationStatus;
    access_url: string;
    expires_at: string;
};

export type QuotationListItemResponse = {
    quotation_id: string;
    quotation_number: string;
    status: QuotationStatus;
    inquiry_id: string;
    inquiry_number: string;
    customer_name: string;
    company_name: string | null;
    valid_until: string | null;
    current_version_number: number | null;
    currency: string | null;
    total_amount: string | number | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
};

export type QuotationListResponse = PaginatedResponse<QuotationListItemResponse>;

export type QuotationStatsResponse = {
    total_quotations: number;
    draft_count: number;
    sent_count: number;
    accepted_count: number;
    rejected_count: number;
    expired_count: number;
    cancelled_count: number;
    expiring_within_7_days: number;
};

export type UpdateQuotationRequest = {
    valid_until: string;
};

export type UpdateQuotationResponse = {
    quotation_id: string;
    valid_until: string;
};

export type RestoreQuotationResponse = {
    quotation_id: string;
    restored_at: string;
};

export type InquiryQuotationListItemResponse = {
    quotation_id: string;
    quotation_number: string;
    status: QuotationStatus;
    valid_until: string | null;
    current_version_number: number | null;
    currency: string | null;
    total_amount: string | number | null;
    created_at: string;
    updated_at: string;
};

export type GetInquiryQuotationsResponse = {
    inquiry_id: string;
    items: InquiryQuotationListItemResponse[];
    total_items: number;
};

export type GetQuotationVersionsResponse = {
    quotation_id: string;
    versions: QuotationVersionResponse[];
    total_items: number;
};

export type GetQuotationVersionResponse = {
    quotation_id: string;
    version: QuotationVersionResponse;
};

export type ExtendQuotationValidityRequest = {
    valid_until: string;
};

export type ExtendQuotationValidityResponse = {
    quotation_id: string;
    quotation_number: string;
    status: QuotationStatus;
    previous_valid_until: string | null;
    valid_until: string;
};

export type CancelQuotationRequest = {
    reason?: string | null;
};

export type CancelQuotationResponse = {
    quotation_id: string;
    quotation_number: string;
    status: QuotationStatus;
    previous_status: QuotationStatus | string;
};

export type QuotationAccessTokenItemResponse = {
    token_id: string;
    expires_at: string;
    last_accessed_at: string | null;
    revoked_at: string | null;
    created_at: string;
};

export type GetQuotationAccessTokensResponse = {
    quotation_id: string;
    items: QuotationAccessTokenItemResponse[];
    total_items: number;
};

export type CreateQuotationAccessTokenResponse = {
    quotation_id: string;
    token_id: string;
    access_token: string;
    expires_at: string;
    created_at: string;
};

export type QuotationActivityItemResponse = {
    activity_id: string;
    action: ActivityAction | string;
    actor_type: ActivityActorType | string;
    actor_admin_id: string | null;
    metadata: Record<string, unknown> | null;
    created_at: string;
};

export type GetQuotationActivitiesResponse = {
    quotation_id: string;
    items: QuotationActivityItemResponse[];
    total_items: number;
};