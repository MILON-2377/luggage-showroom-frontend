export type InquiryStatus =
    | "new"
    | "in_progress"
    | "quoted"
    | "won"
    | "lost"
    | "spam"
    | "closed";

export type InquirySource =
    | "contact_form"
    | "product_page"
    | "email"
    | "phone"
    | "trade_show"
    | "other";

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

export type ListInquiriesParams = {
    page?: number;
    page_size?: number;
    search?: string | null;
    status?: InquiryStatus[];
    source?: InquirySource | null;
    assigned_to?: string | null;
    unassigned?: boolean;
    created_from?: string | null;
    created_to?: string | null;
    has_attachments?: boolean | null;
};

export type InquiryListItemResponse = {
    inquiry_id: string;
    inquiry_number: string;
    customer_name: string;
    company_name: string | null;
    email: string;
    country: string | null;
    subject: string | null;
    status: InquiryStatus;
    source: InquirySource;
    assigned_to: string | null;
    item_count: number;
    attachment_count: number;
    created_at: string;
};

export type InquiryListResponse = PaginatedResponse<InquiryListItemResponse>;

export type InquiryDetailAssigneeResponse = {
    admin_id: string;
    email: string;
};

export type InquiryDetailItemResponse = {
    id: string;
    product_id: string | null;
    product_variant_id: string | null;
    product_name: string;
    product_code: string | null;
    quantity: number;
    target_price: string | number | null;
    currency: string | null;
    specifications: Record<string, unknown> | null;
    created_at: string;
};

export type InquiryDetailAttachmentResponse = {
    id: string;
    media_asset_id: string;
    file_name: string;
    created_at: string;
};

export type InquiryDetailResponse = {
    inquiry_id: string;
    inquiry_number: string;
    customer_name: string;
    company_name: string | null;
    email: string;
    phone: string | null;
    country: string | null;
    subject: string | null;
    message: string;
    status: InquiryStatus;
    source: InquirySource;
    assignee: InquiryDetailAssigneeResponse | null;
    ip_address: string | null;
    user_agent: string | null;
    created_at: string;
    updated_at: string;
    items: InquiryDetailItemResponse[];
    attachments: InquiryDetailAttachmentResponse[];
};

export type UpdateInquiryStatusRequest = {
    status: InquiryStatus;
};

export type AssignInquiryRequest = {
    assigned_to: string | null;
};

export type InquiryStatusCountResponse = {
    status: InquiryStatus;
    count: number;
};

export type InquirySummaryResponse = {
    total: number;
    status_counts: InquiryStatusCountResponse[];
};