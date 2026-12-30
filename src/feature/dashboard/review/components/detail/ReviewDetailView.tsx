"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { FormActions } from "@/src/feature/common/components/form";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { useReviewDetailController } from "../../hooks/useReviewDetailController";
import { ReviewContentFormSection } from "./ReviewContentFormSection";
import { ReviewDetailHeader } from "./ReviewDetailHeader";
import { ReviewModerationSidebar } from "./ReviewModerationSidebar";

type ReviewDetailViewProps = {
    reviewId: string;
};

export function ReviewDetailView({ reviewId }: ReviewDetailViewProps) {
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
        isMutating,
        feedbackError,
        feedbackSuccess,
        form,
        moderation,
        lifecycle,
    } = useReviewDetailController(reviewId);

    if (isLoading) {
        return <CatalogSkeleton variant="form" rows={6} />;
    }

    if (isError || !data) {
        return (
            <div className="space-y-4">
                <Link href="/dashboard/reviews">
                    <Button type="button" variant="ghost" size="sm">
                        <ArrowLeft className="mr-1.5 size-4" aria-hidden="true" />
                        Back to Reviews
                    </Button>
                </Link>
                <CatalogErrorState
                    error={error}
                    fallbackMessage="Unable to load review details."
                    onRetry={() => {
                        void refetch();
                    }}
                />
            </div>
        );
    }

    return (
        <form
            onSubmit={(e) => {
                void form.onSubmit(e);
            }}
            className="space-y-6"
        >
            <ReviewDetailHeader
                reviewerName={data.reviewer_name}
                title={data.title}
                status={data.status}
                isFeatured={data.is_featured}
                isDeleted={lifecycle.isDeleted}
                isMutating={isMutating}
                onRestore={lifecycle.onRestore}
                onDelete={lifecycle.onDelete}
            />

            {feedbackError && (
                <CatalogErrorState
                    variant="banner"
                    error={feedbackError}
                    fallbackMessage={feedbackError}
                />
            )}

            {feedbackSuccess && (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                    {feedbackSuccess}
                </div>
            )}

            <div className="grid gap-6 lg:grid-cols-3">
                <ReviewContentFormSection
                    isMutating={isMutating}
                    values={{
                        reviewerName: form.reviewerName,
                        companyName: form.companyName,
                        country: form.country,
                        reviewerEmail: form.reviewerEmail,
                        avatarMediaId: form.avatarMediaId,
                        rating: form.rating,
                        title: form.title,
                        message: form.message,
                        displayOrder: form.displayOrder,
                    }}
                    handlers={{
                        onReviewerNameChange: form.onReviewerNameChange,
                        onCompanyNameChange: form.onCompanyNameChange,
                        onCountryChange: form.onCountryChange,
                        onReviewerEmailChange: form.onReviewerEmailChange,
                        onAvatarMediaIdChange: form.onAvatarMediaIdChange,
                        onRatingChange: form.onRatingChange,
                        onTitleChange: form.onTitleChange,
                        onMessageChange: form.onMessageChange,
                        onDisplayOrderChange: form.onDisplayOrderChange,
                    }}
                />

                <ReviewModerationSidebar
                    review={data}
                    isMutating={isMutating}
                    rejectionReason={moderation.rejectionReason}
                    onRejectionReasonChange={moderation.onRejectionReasonChange}
                    onApprove={moderation.onApprove}
                    onReject={moderation.onReject}
                    onToggleFeatured={moderation.onToggleFeatured}
                />
            </div>

            {form.hasUnsavedChanges && (
                <FormActions
                    submitLabel="Save Changes"
                    isSubmitting={isMutating}
                    onCancel={form.onDiscard}
                    cancelLabel="Discard"
                    statusText="Unsaved changes to review"
                />
            )}
        </form>
    );
}