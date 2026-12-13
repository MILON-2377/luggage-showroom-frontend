"use client";

import { useCallback, useRef, useState } from "react";

import {
  confirmInquiryAttachmentUpload,
  createInquiryAttachmentUpload,
  uploadFileToPresignedUrl,
} from "../api/inquiry.api";
import {
  ALLOWED_ATTACHMENT_MIME_TYPES,
  MAX_ATTACHMENT_FILE_SIZE,
  MAX_INQUIRY_ATTACHMENTS,
} from "../schemas/inquiry.schema";
import type { InquiryAttachmentItem } from "../types/inquiry.types";

const ALLOWED_MIME_SET = new Set<string>(ALLOWED_ATTACHMENT_MIME_TYPES);

function createLocalAttachmentId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `att_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function validateAttachmentFile(file: File): string | null {
  if (!file.name.trim() || file.name.length > 255) {
    return "File name must be between 1 and 255 characters.";
  }
  if (/[/\\]/.test(file.name)) {
    return "File name must not contain path separators.";
  }
  if (file.size <= 0) {
    return "File is empty.";
  }
  if (file.size > MAX_ATTACHMENT_FILE_SIZE) {
    return "File exceeds the 10 MB maximum size limit.";
  }
  const normalizedMime = file.type.trim().toLowerCase();
  if (!ALLOWED_MIME_SET.has(normalizedMime)) {
    return "Unsupported file type. Allowed: JPG, PNG, WebP, PDF, Word, Excel, CSV.";
  }
  return null;
}

export function useInquiryAttachments() {
  const [attachments, setAttachments] = useState<InquiryAttachmentItem[]>([]);
  const [selectionError, setSelectionError] = useState<string | null>(null);
  const filesByLocalIdRef = useRef<Map<string, File>>(new Map());
  const attachmentIdsRef = useRef<Set<string>>(new Set());

  const updateAttachment = useCallback(
    (localId: string, patch: Partial<InquiryAttachmentItem>) => {
      setAttachments((prev) =>
        prev.map((item) =>
          item.localId === localId ? { ...item, ...patch } : item,
        ),
      );
    },
    [],
  );

  const runUploadPipeline = useCallback(
    async (localId: string, file: File) => {
      const normalizedMime = file.type.trim().toLowerCase();

      try {
        updateAttachment(localId, {
          phase: "initializing",
          errorMessage: null,
        });

        const initResult = await createInquiryAttachmentUpload({
          original_filename: file.name.trim(),
          mime_type: normalizedMime,
          file_size: file.size,
        });

        updateAttachment(localId, {
          mediaAssetId: initResult.media_asset_id,
          phase: "uploading",
        });

        await uploadFileToPresignedUrl(
          initResult.upload_url,
          initResult.upload_params,
          file,
        );

        updateAttachment(localId, { phase: "confirming" });

        const confirmResult = await confirmInquiryAttachmentUpload(
          initResult.media_asset_id,
        );

        updateAttachment(localId, {
          mediaAssetId: confirmResult.media_asset_id,
          status: confirmResult.status,
          phase: "confirmed",
          errorMessage: null,
        });
      } catch (err) {
        updateAttachment(localId, {
          phase: "error",
          errorMessage:
            err instanceof Error ? err.message : "Attachment upload failed.",
        });
      }
    },
    [updateAttachment],
  );

  const addFiles = useCallback(
    (fileList: FileList | File[]) => {
      const incoming = Array.from(fileList);
      if (incoming.length === 0) return;

      setSelectionError(null);

      const remainingSlots =
        MAX_INQUIRY_ATTACHMENTS - attachmentIdsRef.current.size;

      if (remainingSlots <= 0) {
        setSelectionError(
          `Maximum ${MAX_INQUIRY_ATTACHMENTS} attachments allowed per inquiry.`,
        );
        return;
      }

      if (incoming.length > remainingSlots) {
        setSelectionError(
          `Only ${remainingSlots} more attachment(s) can be added (max ${MAX_INQUIRY_ATTACHMENTS}).`,
        );
      }

      const nextItems: InquiryAttachmentItem[] = [];
      const queuedUploads: Array<{ localId: string; file: File }> = [];

      for (const file of incoming.slice(0, remainingSlots)) {
        const validationError = validateAttachmentFile(file);
        const localId = createLocalAttachmentId();
        attachmentIdsRef.current.add(localId);

        if (validationError) {
          nextItems.push({
            localId,
            fileName: file.name,
            mimeType: file.type,
            fileSize: file.size,
            mediaAssetId: null,
            status: null,
            phase: "error",
            errorMessage: validationError,
          });
          continue;
        }

        filesByLocalIdRef.current.set(localId, file);
        nextItems.push({
          localId,
          fileName: file.name.trim(),
          mimeType: file.type.trim().toLowerCase(),
          fileSize: file.size,
          mediaAssetId: null,
          status: null,
          phase: "initializing",
          errorMessage: null,
        });
        queuedUploads.push({ localId, file });
      }

      setAttachments((prev) => [...prev, ...nextItems]);

      for (const task of queuedUploads) {
        void runUploadPipeline(task.localId, task.file);
      }
    },
    [runUploadPipeline],
  );

  const retryAttachment = useCallback(
    (localId: string) => {
      const file = filesByLocalIdRef.current.get(localId);
      if (!file) return;
      void runUploadPipeline(localId, file);
    },
    [runUploadPipeline],
  );

  const removeAttachment = useCallback((localId: string) => {
    filesByLocalIdRef.current.delete(localId);
    attachmentIdsRef.current.delete(localId);
    setSelectionError(null);
    setAttachments((prev) => prev.filter((item) => item.localId !== localId));
  }, []);

  const clearAttachments = useCallback(() => {
    filesByLocalIdRef.current.clear();
    attachmentIdsRef.current.clear();
    setSelectionError(null);
    setAttachments([]);
  }, []);

  const isUploading = attachments.some(
    (item) =>
      item.phase === "initializing" ||
      item.phase === "uploading" ||
      item.phase === "confirming",
  );

  const hasFailedAttachments = attachments.some(
    (item) => item.phase === "error",
  );

  const confirmedAttachmentIds = attachments
    .filter(
      (item): item is InquiryAttachmentItem & { mediaAssetId: string } =>
        item.phase === "confirmed" && Boolean(item.mediaAssetId),
    )
    .map((item) => item.mediaAssetId);

  return {
    attachments,
    confirmedAttachmentIds,
    isUploading,
    hasFailedAttachments,
    selectionError,
    addFiles,
    retryAttachment,
    removeAttachment,
    clearAttachments,
  };
}