"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import {
    confirmPublicInquiryAttachmentUpload,
    requestPublicInquiryAttachmentUpload,
    submitPublicInquiry,
} from "../api/inquiry.api";
import type {
    CreatePublicInquiryRequest,
    CreatePublicInquiryResponse,
    PublicMediaStatus,
} from "../types/inquiry.types";

export const MAX_INQUIRY_ATTACHMENT_BYTES = 10 * 1024 * 1024;
export const MAX_INQUIRY_ATTACHMENTS = 10;

export const ALLOWED_INQUIRY_ATTACHMENT_MIME_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/csv",
]);

export type UploadedInquiryAttachment = {
    localId: string;
    mediaAssetId: string;
    fileName: string;
    fileSize: number;
    mimeType: string;
    status: PublicMediaStatus;
};

export function validateAttachmentFile(file: File): string | null {
    const normalizedMime = file.type.trim().toLowerCase();

    if (!file.name.trim()) {
        return "File name is required.";
    }
    if (file.name.includes("/") || file.name.includes("\\")) {
        return "File name cannot contain slash characters.";
    }
    if (file.size <= 0) {
        return "File must not be empty.";
    }
    if (file.size > MAX_INQUIRY_ATTACHMENT_BYTES) {
        return "Each file must be 10 MB or smaller.";
    }
    if (!ALLOWED_INQUIRY_ATTACHMENT_MIME_TYPES.has(normalizedMime)) {
        return "Unsupported file type. Allowed: JPEG, PNG, WebP, PDF, DOC, DOCX, XLS, XLSX, CSV.";
    }

    return null;
}

async function uploadBinaryToPresignedTarget(
    file: File,
    uploadUrl: string,
    uploadParams: Record<string, string>,
): Promise<void> {
    const hasFormFields = Object.keys(uploadParams).length > 0;

    if (hasFormFields) {
        const formData = new FormData();
        for (const [key, val] of Object.entries(uploadParams)) {
            formData.append(key, val);
        }
        formData.append("file", file);

        const uploadResponse = await fetch(uploadUrl, {
            method: "POST",
            body: formData,
        });

        if (!uploadResponse.ok) {
            throw new Error("File upload to storage failed.");
        }
        return;
    }

    const putResponse = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
            "Content-Type": file.type || "application/octet-stream",
        },
        body: file,
    });

    if (!putResponse.ok) {
        throw new Error("File upload to storage failed.");
    }
}

export function usePublicInquiryAttachments() {
    const [attachments, setAttachments] = useState<UploadedInquiryAttachment[]>(
        [],
    );
    const [uploadingCount, setUploadingCount] = useState<number>(0);
    const [uploadError, setUploadError] = useState<string | null>(null);

    async function uploadFile(file: File): Promise<UploadedInquiryAttachment | null> {
        setUploadError(null);

        if (attachments.length >= MAX_INQUIRY_ATTACHMENTS) {
            setUploadError(
                `You can attach up to ${MAX_INQUIRY_ATTACHMENTS} files per inquiry.`,
            );
            return null;
        }

        const validationError = validateAttachmentFile(file);
        if (validationError) {
            setUploadError(validationError);
            return null;
        }

        setUploadingCount((c) => c + 1);

        try {
            const initData = await requestPublicInquiryAttachmentUpload({
                original_filename: file.name.trim(),
                mime_type: file.type.trim().toLowerCase(),
                file_size: file.size,
            });

            await uploadBinaryToPresignedTarget(
                file,
                initData.upload_url,
                initData.upload_params,
            );

            const confirmed = await confirmPublicInquiryAttachmentUpload(
                initData.media_asset_id,
            );

            const entry: UploadedInquiryAttachment = {
                localId: `${initData.media_asset_id}-${Date.now()}`,
                mediaAssetId: initData.media_asset_id,
                fileName: file.name.trim(),
                fileSize: file.size,
                mimeType: file.type.trim().toLowerCase(),
                status: confirmed.status,
            };

            setAttachments((prev) => [...prev, entry]);
            return entry;
        } catch (err) {
            const message =
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to upload attachment.";
            setUploadError(message);
            return null;
        } finally {
            setUploadingCount((c) => Math.max(0, c - 1));
        }
    }

    function removeAttachment(localId: string) {
        setUploadError(null);
        setAttachments((prev) => prev.filter((item) => item.localId !== localId));
    }

    function resetAttachments() {
        setUploadError(null);
        setAttachments([]);
    }

    return {
        attachments,
        attachmentIds: attachments.map((a) => a.mediaAssetId),
        isUploading: uploadingCount > 0,
        uploadError,
        clearUploadError: () => setUploadError(null),
        uploadFile,
        removeAttachment,
        resetAttachments,
    };
}

export function useSubmitPublicInquiryMutation() {
    return useMutation<
        CreatePublicInquiryResponse,
        Error,
        CreatePublicInquiryRequest
    >({
        mutationFn: submitPublicInquiry,
    });
}