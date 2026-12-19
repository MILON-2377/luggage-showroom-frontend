"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { createReviewFormSchema } from "../schemas/review.schema";
import { useCreateReviewMutation } from "./useReviews";

export function useReviewCreateController() {
    const router = useRouter();
    const createMutation = useCreateReviewMutation();

    const [reviewerName, setReviewerName] = useState<string>("");
    const [companyName, setCompanyName] = useState<string>("");
    const [country, setCountry] = useState<string>("");
    const [reviewerEmail, setReviewerEmail] = useState<string>("");
    const [avatarMediaId, setAvatarMediaId] = useState<string>("");
    const [rating, setRating] = useState<number>(5);
    const [title, setTitle] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const [isFeatured, setIsFeatured] = useState<boolean>(false);
    const [displayOrder, setDisplayOrder] = useState<number>(0);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const isSubmitting = createMutation.isPending;

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrorMessage(null);

        const parsed = createReviewFormSchema.safeParse({
            reviewer_name: reviewerName,
            company_name: companyName,
            country,
            reviewer_email: reviewerEmail,
            avatar_media_id: avatarMediaId,
            rating,
            title,
            message,
            is_featured: isFeatured,
            display_order: displayOrder,
        });

        if (!parsed.success) {
            setErrorMessage(
                parsed.error.issues[0]?.message ?? "Invalid review details.",
            );
            return;
        }

        const v = parsed.data;

        try {
            const created = await createMutation.mutateAsync({
                reviewer_name: v.reviewer_name,
                company_name: v.company_name || null,
                country: v.country || null,
                reviewer_email: v.reviewer_email ? v.reviewer_email.toLowerCase() : null,
                avatar_media_id: v.avatar_media_id || null,
                rating: v.rating,
                title: v.title || null,
                message: v.message,
                is_featured: v.is_featured,
                display_order: v.display_order,
            });
            router.push(`/dashboard/reviews/${created.review_id}`);
        } catch (err) {
            setErrorMessage(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to create review.",
            );
        }
    }

    function handleCancel() {
        router.push("/dashboard/reviews");
    }

    return {
        isSubmitting,
        errorMessage,
        values: {
            reviewerName,
            companyName,
            country,
            reviewerEmail,
            avatarMediaId,
            rating,
            title,
            message,
            isFeatured,
            displayOrder,
        },
        handlers: {
            onReviewerNameChange: setReviewerName,
            onCompanyNameChange: setCompanyName,
            onCountryChange: setCountry,
            onReviewerEmailChange: setReviewerEmail,
            onAvatarMediaIdChange: setAvatarMediaId,
            onRatingChange: setRating,
            onTitleChange: setTitle,
            onMessageChange: setMessage,
            onIsFeaturedChange: setIsFeatured,
            onDisplayOrderChange: setDisplayOrder,
            onSubmit: handleSubmit,
            onCancel: handleCancel,
        },
    };
}