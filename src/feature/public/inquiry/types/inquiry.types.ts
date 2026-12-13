export type PublicInquirySource = "contact_form" | "product_page";

export type PublicInquiryMediaStatus =
    | "pending_upload"
    | "uploaded"
    | "confirmed"
    | "failed"
    | string;

export interface CreatePublicInquiryItemPayload {
    product_id?: string | null;
    product_variant_id?: string | null;
    product_name?: string | null;
    quantity?: number;
    target_price?: string | number | null;
    currency?: string | null;
    specifications?: Record<string, unknown> | null;
}

export interface CreatePublicInquiryPayload {
    customer_name: string;
    company_name?: string | null;
    email: string;
    phone?: string | null;
    country?: string | null;
    subject?: string | null;
    message: string;
    source?: PublicInquirySource;
    items?: CreatePublicInquiryItemPayload[];
    attachment_ids?: string[];
    website?: string | null;
}

export interface CreatePublicInquiryResponse {
    inquiry_id: string;
    inquiry_number: string;
}

export interface CreatePublicInquiryAttachmentUploadRequest {
    original_filename: string;
    mime_type: string;
    file_size: number;
}

export interface CreatePublicInquiryAttachmentUploadResponse {
    media_asset_id: string;
    upload_url: string;
    upload_params: Record<string, string>;
}

export interface ConfirmPublicInquiryAttachmentResponse {
    media_asset_id: string;
    status: PublicInquiryMediaStatus;
}

export interface InquiryBasketItem {
    basketItemId: string;
    productId: string | null;
    productVariantId: string | null;
    productName: string;
    productCode?: string | null;
    variantLabel?: string | null;
    quantity: number;
    targetPrice: string;
    currency: string;
    specifications: Record<string, string>;
    isCustom: boolean;
}

export type InquiryAttachmentPhase =
    | "initializing"
    | "uploading"
    | "confirming"
    | "confirmed"
    | "error";

export interface InquiryAttachmentItem {
    localId: string;
    fileName: string;
    mimeType: string;
    fileSize: number;
    mediaAssetId: string | null;
    status: PublicInquiryMediaStatus | null;
    phase: InquiryAttachmentPhase;
    errorMessage: string | null;
}