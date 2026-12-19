"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import type { ReviewStatus } from "../types/review.types";
import {
    useApproveReviewMutation,
    useDeleteReviewMutation,
    useRejectReviewMutation,
    useRestoreReviewMutation,
    useReviewDetailQuery,
    useSetReviewFeaturedMutation,
    useUpdateReviewMutation,
} from "./useReviews";

export function useReviewDetailController(reviewId: string) {
    const router = useRouter();
    const detailQuery = useReviewDetailQuery(reviewId);

    const updateMutation = useUpdateReviewMutation();
    const approveMutation = useApproveReviewMutation();
    const rejectMutation = useRejectReviewMutation();
    const setFeaturedMutation = useSetReviewFeaturedMutation();
    const deleteMutation = useDeleteReviewMutation();
    const restoreMutation = useRestoreReviewMutation();

    const [reviewerNameDraft, setReviewerNameDraft] = useState<string | null>(
        null,
    );
    const [companyNameDraft, setCompanyNameDraft] = useState<string | null>(
        null,
    );
    const [countryDraft, setCountryDraft] = useState<string | null>(null);
    const [reviewerEmailDraft, setReviewerEmailDraft] = useState<string | null>(
        null,
    );
    const [avatarMediaIdDraft, setAvatarMediaIdDraft] = useState<string | null>(
        null,
    );
    const [ratingDraft, setRatingDraft] = useState<number | null>(null);
    const [titleDraft, setTitleDraft] = useState<string | null>(null);
    const [messageDraft, setMessageDraft] = useState<string | null>(null);
    const [displayOrderDraft, setDisplayOrderDraft] = useState<number | null>(
        null,
    );
    const [rejectionReason, setRejectionReason] = useState<string>("");

    const [feedbackError, setFeedbackError] = useState<string | null>(null);
    const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);

    const data = detailQuery.data;

    const reviewerName = reviewerNameDraft ?? data?.reviewer_name ?? "";
    const companyName = companyNameDraft ?? data?.company_name ?? "";
    const country = countryDraft ?? data?.country ?? "";
    const reviewerEmail = reviewerEmailDraft ?? data?.reviewer_email ?? "";
    const avatarMediaId = avatarMediaIdDraft ?? data?.avatar_media_id ?? "";
    const rating = ratingDraft ?? data?.rating ?? 5;
    const title = titleDraft ?? data?.title ?? "";
    const message = messageDraft ?? data?.message ?? "";
    const displayOrder = displayOrderDraft ?? data?.display_order ?? 0;

    const isMutating =
        updateMutation.isPending ||
        approveMutation.isPending ||
        rejectMutation.isPending ||
        setFeaturedMutation.isPending ||
        deleteMutation.isPending ||
        restoreMutation.isPending;

    const hasUnsavedChanges = Boolean(
        data &&
            (reviewerName.trim() !== data.reviewer_name ||
                (companyName.trim() || null) !== data.company_name ||
                (country.trim() || null) !== data.country ||
                (reviewerEmail.trim().toLowerCase() || null) !==
                    data.reviewer_email ||
                (avatarMediaId.trim() || null) !== data.avatar_media_id ||
                rating !== data.rating ||
                (title.trim() || null) !== data.title ||
                message.trim() !== data.message ||
                displayOrder !== data.display_order),
    );

    function clearDrafts() {
        setReviewerNameDraft(null);
        setCompanyNameDraft(null);
        setCountryDraft(null);
        setReviewerEmailDraft(null);
        setAvatarMediaIdDraft(null);
        setRatingDraft(null);
        setTitleDraft(null);
        setMessageDraft(null);
        setDisplayOrderDraft(null);
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!data || !hasUnsavedChanges) return;

        setFeedbackError(null);
        setFeedbackSuccess(null);

        try {
            await updateMutation.mutateAsync({
                reviewId,
                payload: {
                    reviewer_name: reviewerName.trim(),
                    company_name: companyName.trim() || null,
                    country: country.trim() || null,
                    reviewer_email: reviewerEmail.trim().toLowerCase() || null,
                    avatar_media_id: avatarMediaId.trim() || null,
                    rating,
                    title: title.trim() || null,
                    message: message.trim(),
                    display_order: displayOrder,
                },
            });
            clearDrafts();
            setFeedbackSuccess("Review changes saved.");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to save review changes.",
            );
        }
    }

    async function handleApprove() {
        setFeedbackError(null);
        setFeedbackSuccess(null);
        try {
            await approveMutation.mutateAsync(reviewId);
            setFeedbackSuccess("Review approved.");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to approve review.",
            );
        }
    }

    async function handleReject() {
        setFeedbackError(null);
        setFeedbackSuccess(null);
        try {
            const trimmedReason = rejectionReason.trim();
            await rejectMutation.mutateAsync({
                reviewId,
                payload: trimmedReason ? { reason: trimmedReason } : undefined,
            });
            setRejectionReason("");
            setFeedbackSuccess("Review rejected.");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to reject review.",
            );
        }
    }

    async function handleToggleFeatured(nextFeatured: boolean) {
        setFeedbackError(null);
        setFeedbackSuccess(null);
        try {
            await setFeaturedMutation.mutateAsync({
                reviewId,
                payload: { is_featured: nextFeatured },
            });
            setFeedbackSuccess(
                nextFeatured ? "Review featured." : "Review unfeatured.",
            );
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to update featured flag.",
            );
        }
    }

    async function handleDelete() {
        setFeedbackError(null);
        setFeedbackSuccess(null);
        try {
            await deleteMutation.mutateAsync(reviewId);
            router.push("/dashboard/reviews");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to delete review.",
            );
        }
    }

    async function handleRestore() {
        setFeedbackError(null);
        setFeedbackSuccess(null);
        try {
            await restoreMutation.mutateAsync(reviewId);
            clearDrafts();
            setFeedbackSuccess("Review restored.");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to restore review.",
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
        form: {
            reviewerName,
            companyName,
            country,
            reviewerEmail,
            avatarMediaId,
            rating,
            title,
            message,
            displayOrder,
            hasUnsavedChanges,
            onReviewerNameChange: setReviewerNameDraft,
            onCompanyNameChange: setCompanyNameDraft,
            onCountryChange: setCountryDraft,
            onReviewerEmailChange: setReviewerEmailDraft,
            onAvatarMediaIdChange: setAvatarMediaIdDraft,
            onRatingChange: setRatingDraft,
            onTitleChange: setTitleDraft,
            onMessageChange: setMessageDraft,
            onDisplayOrderChange: setDisplayOrderDraft,
            onDiscard: clearDrafts,
            onSubmit: handleSave,
        },
        moderation: {
            status: (data?.status ?? "pending") as ReviewStatus,
            isFeatured: data?.is_featured ?? false,
            rejectionReason,
            onRejectionReasonChange: setRejectionReason,
            onApprove: handleApprove,
            onReject: handleReject,
            onToggleFeatured: handleToggleFeatured,
        },
        lifecycle: {
            isDeleted: Boolean(data?.deleted_at),
            onDelete: handleDelete,
            onRestore: handleRestore,
        },
    };
}