"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
    useAssignInquiryMutation,
    useDeleteInquiryMutation,
    useInquiryDetailQuery,
    useRestoreInquiryMutation,
    useUpdateInquiryStatusMutation,
} from "./useInquiries";
import type { InquiryStatus } from "../types/inquiry.types";

export function useInquiryDetailController(inquiryId: string) {
    const router = useRouter();
    const detailQuery = useInquiryDetailQuery(inquiryId);

    const updateStatusMutation = useUpdateInquiryStatusMutation();
    const assignMutation = useAssignInquiryMutation();
    const deleteMutation = useDeleteInquiryMutation();
    const restoreMutation = useRestoreInquiryMutation();

    const [statusDraft, setStatusDraft] = useState<InquiryStatus | null>(null);
    const [assigneeDraft, setAssigneeDraft] = useState<string | null>(null);
    const [feedbackError, setFeedbackError] = useState<string | null>(null);
    const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);

    const data = detailQuery.data;

    const selectedStatus: InquiryStatus =
        statusDraft ?? data?.status ?? "new";
    const assigneeInput: string =
        assigneeDraft ?? data?.assignee?.admin_id ?? "";

    const isMutating =
        updateStatusMutation.isPending ||
        assignMutation.isPending ||
        deleteMutation.isPending ||
        restoreMutation.isPending;

    const currentAssigneeId = data?.assignee?.admin_id ?? "";
    const trimmedAssignee = assigneeInput.trim();
    const hasStatusChange = Boolean(data && selectedStatus !== data.status);
    const hasAssigneeChange = Boolean(
        data && trimmedAssignee !== currentAssigneeId,
    );
    const hasUnsavedChanges = hasStatusChange || hasAssigneeChange;

    async function persistChanges(
        nextStatus: InquiryStatus,
        nextAssigneeId: string | null,
        successMessage: string,
    ) {
        if (!data) return;
        setFeedbackError(null);
        setFeedbackSuccess(null);

        try {
            if (nextStatus !== data.status) {
                await updateStatusMutation.mutateAsync({
                    inquiryId,
                    payload: { status: nextStatus },
                });
            }

            if (nextAssigneeId !== (data.assignee?.admin_id ?? null)) {
                await assignMutation.mutateAsync({
                    inquiryId,
                    payload: { assigned_to: nextAssigneeId },
                });
            }

            setStatusDraft(null);
            setAssigneeDraft(null);
            setFeedbackSuccess(successMessage);
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to save inquiry changes.",
            );
        }
    }

    async function handleFormSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!data || !hasUnsavedChanges) return;
        await persistChanges(
            selectedStatus,
            trimmedAssignee || null,
            "Inquiry changes saved.",
        );
    }

    async function handleQuickAssign() {
        if (!data || !trimmedAssignee) return;
        await persistChanges(
            selectedStatus,
            trimmedAssignee,
            "Inquiry assignee updated.",
        );
    }

    async function handleUnassign() {
        if (!data) return;
        setAssigneeDraft("");
        await persistChanges(
            selectedStatus,
            null,
            "Inquiry unassigned.",
        );
    }

    function handleDiscardChanges() {
        setStatusDraft(null);
        setAssigneeDraft(null);
        setFeedbackError(null);
        setFeedbackSuccess(null);
    }

    async function handleDelete() {
        setFeedbackError(null);
        setFeedbackSuccess(null);

        try {
            await deleteMutation.mutateAsync(inquiryId);
            router.push("/dashboard/inquiries");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to delete inquiry.",
            );
        }
    }

    async function handleRestore() {
        setFeedbackError(null);
        setFeedbackSuccess(null);

        try {
            await restoreMutation.mutateAsync(inquiryId);
            setStatusDraft(null);
            setAssigneeDraft(null);
            setFeedbackSuccess("Inquiry restored.");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to restore inquiry.",
            );
        }
    }

    return {
        data,
        isLoading: detailQuery.isLoading,
        isError: detailQuery.isError,
        error: detailQuery.error,
        refetch: detailQuery.refetch,
        isMutating,
        feedbackError,
        feedbackSuccess,
        ownership: {
            selectedStatus,
            assigneeInput,
            trimmedAssignee,
            onStatusChange: setStatusDraft,
            onAssigneeInputChange: setAssigneeDraft,
            onQuickAssign: handleQuickAssign,
            onUnassign: handleUnassign,
        },
        form: {
            hasUnsavedChanges,
            onSubmit: handleFormSubmit,
            onDiscard: handleDiscardChanges,
        },
        lifecycle: {
            onDelete: handleDelete,
            onRestore: handleRestore,
        },
    };
}