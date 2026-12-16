export type QuotationStatus =
    | "draft"
    | "sent"
    | "viewed"
    | "accepted"
    | "rejected"
    | "expired"
    | string;

export interface PublicQuotationItem {
    product_name: string;
    product_code: string | null;
    description: string | null;
    quantity: number;
    unit_price: string;
    discount_amount: string;
    total_price: string;
    specifications: Record<string, unknown> | null;
}

export interface PublicQuotationVersion {
    version_number: number;
    subtotal: string;
    discount_amount: string;
    shipping_cost: string;
    tax_amount: string;
    total_amount: string;
    currency: string;
    payment_terms: string | null;
    delivery_terms: string | null;
    notes: string | null;
    items: PublicQuotationItem[];
}

export interface PublicQuotation {
    quotation_id: string;
    quotation_number: string;
    status: QuotationStatus;
    valid_until: string | null;
    current_version: PublicQuotationVersion;
}

export interface AcceptPublicQuotationPayload {
    accepted_by_name: string;
    accepted_by_email: string;
}

export interface AcceptPublicQuotationResponse {
    quotation_id: string;
    quotation_number: string;
    status: string;
    accepted_at: string;
}

export interface RejectPublicQuotationPayload {
    rejected_by_name: string;
    rejected_by_email: string;
    reason?: string | null;
}

export interface RejectPublicQuotationResponse {
    quotation_id: string;
    quotation_number: string;
    status: string;
    rejected_at: string;
}

export interface CreateQuotationChangeRequestPayload {
    requested_by_name: string;
    requested_by_email: string;
    message: string;
}

export interface QuotationChangeRequestResponse {
    change_request_id: string;
    quotation_id: string;
    quotation_number: string;
    quotation_version_id: string;
    requested_by_name: string;
    requested_by_email: string;
    message: string;
    status: string;
    created_at: string;
}

export interface QuotationApiError {
    status: number;
    message: string;
    fieldErrors?: Record<string, string>;
}