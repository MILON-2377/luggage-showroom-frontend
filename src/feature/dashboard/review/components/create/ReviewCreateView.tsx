"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    FormActions,
    FormCheckbox,
    FormSection,
} from "@/src/feature/common/components/form";
import { CatalogErrorState } from "@/src/feature/dashboard/catalog/components/shared";

import { useReviewCreateController } from "../../hooks/useReviewCreateController";
import { ReviewContentFormSection } from "../detail/ReviewContentFormSection";

export function ReviewCreateView() {
    const {
        isSubmitting,
        errorMessage,
        values,
        handlers,
    } = useReviewCreateController();

    return (
        <form
            onSubmit={(e) => {
                void handlers.onSubmit(e);
            }}
            className="space-y-6"
        >
            <div className="space-y-1">
                <Link href="/dashboard/reviews">
                    <Button type="button" variant="ghost" size="sm">
                        <ArrowLeft className="mr-1.5 size-4" aria-hidden="true" />
                        Back to Reviews
                    </Button>
                </Link>
                <h1 className="text-lg font-semibold text-[var(--foreground)]">
                    Create Review
                </h1>
                <p className="text-xs text-[var(--muted-foreground)]">
                    Manually add a verified customer review to the dashboard.
                </p>
            </div>

            {errorMessage && (
                <CatalogErrorState
                    variant="banner"
                    error={errorMessage}
                    fallbackMessage={errorMessage}
                />
            )}

            <div className="grid gap-6 lg:grid-cols-3">
                <ReviewContentFormSection
                    isMutating={isSubmitting}
                    values={{
                        reviewerName: values.reviewerName,
                        companyName: values.companyName,
                        country: values.country,
                        reviewerEmail: values.reviewerEmail,
                        avatarMediaId: values.avatarMediaId,
                        rating: values.rating,
                        title: values.title,
                        message: values.message,
                        displayOrder: values.displayOrder,
                    }}
                    handlers={{
                        onReviewerNameChange: handlers.onReviewerNameChange,
                        onCompanyNameChange: handlers.onCompanyNameChange,
                        onCountryChange: handlers.onCountryChange,
                        onReviewerEmailChange: handlers.onReviewerEmailChange,
                        onAvatarMediaIdChange: handlers.onAvatarMediaIdChange,
                        onRatingChange: handlers.onRatingChange,
                        onTitleChange: handlers.onTitleChange,
                        onMessageChange: handlers.onMessageChange,
                        onDisplayOrderChange: handlers.onDisplayOrderChange,
                    }}
                />

                <div className="space-y-6">
                    <FormSection
                        title="Visibility"
                        description="Control whether this review is featured immediately."
                    >
                        <FormCheckbox
                            label="Featured Review"
                            description="Highlight this review on public sections."
                            checked={values.isFeatured}
                            onChange={handlers.onIsFeaturedChange}
                        />
                    </FormSection>
                </div>
            </div>

            <FormActions
                submitLabel="Create Review"
                isSubmitting={isSubmitting}
                onCancel={handlers.onCancel}
                cancelLabel="Cancel"
            />
        </form>
    );
}