import {
    PUBLIC_ENDPOINTS,
} from "@/src/lib/api/client/endpoints";

import type {
    ConfirmPublicInquiryAttachmentResponse,
    CreatePublicInquiryAttachmentUploadRequest,
    CreatePublicInquiryAttachmentUploadResponse,
    CreatePublicInquiryPayload,
    CreatePublicInquiryResponse,
} from "../types/inquiry.types";

function getErrorMessage(status: number, body: unknown): string {
    if (body && typeof body === "object" && "detail" in body) {
        const detail = (body as { detail?: unknown }).detail;
        if (typeof detail === "string" && detail.trim()) {
            return detail;
        }
        if (Array.isArray(detail) && detail.length > 0) {
            const first = detail[0] as { msg?: string };
            if (first?.msg) return first.msg;
        }
    }
    return `Request failed with status ${status}.`;
}

async function parseJsonSafe(response: Response): Promise<unknown> {
    const text = await response.text();
    if (!text) return null;
    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}

export async function createInquiryAttachmentUpload(
    request: CreatePublicInquiryAttachmentUploadRequest,
): Promise<CreatePublicInquiryAttachmentUploadResponse> {
    const response = await fetch(
        PUBLIC_ENDPOINTS.inquiries.createAttachmentUpload,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            cache: "no-store",
            body: JSON.stringify(request),
        },
    );

    const data = await parseJsonSafe(response);
    if (!response.ok) {
        throw new Error(getErrorMessage(response.status, data));
    }

    return data as CreatePublicInquiryAttachmentUploadResponse;
}

export async function uploadFileToPresignedUrl(
    uploadUrl: string,
    uploadParams: Record<string, string>,
    file: File,
): Promise<void> {
    const formData = new FormData();
    for (const [key, value] of Object.entries(uploadParams)) {
        formData.append(key, value);
    }
    formData.append("file", file);

    const response = await fetch(uploadUrl, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        throw new Error(`Storage upload failed with status ${response.status}.`);
    }
}

export async function confirmInquiryAttachmentUpload(
    mediaAssetId: string,
): Promise<ConfirmPublicInquiryAttachmentResponse> {
    const response = await fetch(
        PUBLIC_ENDPOINTS.inquiries.confirmAttachmentUpload(mediaAssetId),
        {
            method: "POST",
            cache: "no-store",
        },
    );

    const data = await parseJsonSafe(response);
    if (!response.ok) {
        throw new Error(getErrorMessage(response.status, data));
    }

    return data as ConfirmPublicInquiryAttachmentResponse;
}

export async function createPublicInquiry(
    payload: CreatePublicInquiryPayload,
): Promise<CreatePublicInquiryResponse> {
    const response = await fetch(PUBLIC_ENDPOINTS.inquiries.create, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify(payload),
    });

    const data = await parseJsonSafe(response);
    if (!response.ok) {
        throw new Error(getErrorMessage(response.status, data));
    }

    return data as CreatePublicInquiryResponse;
}