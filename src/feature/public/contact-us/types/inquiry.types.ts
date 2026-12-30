export type PublicInquirySource = "contact_form" | "product_page";

export type PublicAttachmentMediaType = "image" | "document";

export type PublicMediaStatus = "pending" | "uploaded" | "verified" | "failed";

export type PublicInquiryItemInput = {
    product_id?: string | null;
    product_variant_id?: string | null;
    product_name?: string | null;
    quantity: number;
    target_price?: string | number | null;
    currency?: string | null;
    specifications?: Record<string, unknown> | null;
};

export type CreatePublicInquiryRequest = {
    customer_name: string;
    company_name?: string | null;
    email: string;
    phone?: string | null;
    country?: string | null;
    subject?: string | null;
    message: string;
    source?: PublicInquirySource;
    items?: PublicInquiryItemInput[];
    attachment_ids?: string[];
    website?: string | null;
};

export type CreatePublicInquiryResponse = {
    inquiry_id: string;
    inquiry_number: string;
};

export type CreatePublicInquiryAttachmentUploadRequest = {
    original_filename: string;
    mime_type: string;
    file_size: number;
};

export type CreatePublicInquiryAttachmentUploadResponse = {
    media_asset_id: string;
    upload_url: string;
    upload_params: Record<string, string>;
};

export type ConfirmPublicInquiryAttachmentResponse = {
    media_asset_id: string;
    status: PublicMediaStatus;
};