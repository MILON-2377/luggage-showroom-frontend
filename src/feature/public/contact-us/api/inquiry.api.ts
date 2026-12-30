import type {
    ConfirmPublicInquiryAttachmentResponse,
    CreatePublicInquiryAttachmentUploadRequest,
    CreatePublicInquiryAttachmentUploadResponse,
    CreatePublicInquiryRequest,
    CreatePublicInquiryResponse,
} from "../types/inquiry.types";

import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

async function parseJsonOrThrow<T>(
    response: Response,
    fallbackMessage: string,
): Promise<T> {
    if (!response.ok) {
        let message = fallbackMessage;
        try {
            const body = (await response.json()) as {
                detail?: string;
                message?: string;
            };
            if (typeof body.detail === "string" && body.detail.trim()) {
                message = body.detail;
            } else if (typeof body.message === "string" && body.message.trim()) {
                message = body.message;
            }
        } catch {
            // Keep fallbackMessage when response body is not JSON
        }
        throw new Error(message);
    }

    return (await response.json()) as T;
}

export async function submitPublicInquiry(
    payload: CreatePublicInquiryRequest,
): Promise<CreatePublicInquiryResponse> {
    const response = await fetch(PUBLIC_ENDPOINTS.inquiries.create, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify(payload),
    });

    return parseJsonOrThrow<CreatePublicInquiryResponse>(
        response,
        "Unable to submit your inquiry.",
    );
}

export async function requestPublicInquiryAttachmentUpload(
    payload: CreatePublicInquiryAttachmentUploadRequest,
): Promise<CreatePublicInquiryAttachmentUploadResponse> {
    const response = await fetch(PUBLIC_ENDPOINTS.inquiries.createAttachmentUpload, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify(payload),
    });

    return parseJsonOrThrow<CreatePublicInquiryAttachmentUploadResponse>(
        response,
        "Unable to initialize attachment upload.",
    );
}

export async function confirmPublicInquiryAttachmentUpload(
    mediaAssetId: string,
): Promise<ConfirmPublicInquiryAttachmentResponse> {
    const response = await fetch(
        PUBLIC_ENDPOINTS.inquiries.confirmAttachmentUpload(mediaAssetId),
        {
            method: "POST",
            cache: "no-store",
        },
    );

    return parseJsonOrThrow<ConfirmPublicInquiryAttachmentResponse>(
        response,
        "Unable to confirm attachment upload.",
    );
}