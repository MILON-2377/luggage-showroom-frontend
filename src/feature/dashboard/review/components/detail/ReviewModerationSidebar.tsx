"use client";

import { CheckCircle2, Star, XCircle } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { FormField, FormSection } from "@/src/feature/common/components/form";

import {
    REVIEW_SOURCE_LABELS,
    REVIEW_STATUS_LABELS,
} from "../../constants/review.constants";
import type { AdminReviewResponse } from "../../types/review.types";

type ReviewModerationSidebarProps = {
    review: AdminReviewResponse;
    isMutating: boolean;
    rejectionReason: string;
    onRejectionReasonChange: (value: string) => void;
    onApprove: () => Promise<void>;
    onReject: () => Promise<void>;
    onToggleFeatured: (nextFeatured: boolean) => Promise<void>;
};

function formatDateTime(iso: string | null): string {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export function ReviewModerationSidebar({
    review,
    isMutating,
    rejectionReason,
    onRejectionReasonChange,
    onApprove,
    onReject,
    onToggleFeatured,
}: ReviewModerationSidebarProps) {
    return (
        <div className="space-y-6">
            <FormSection
                title="Moderation"
                description="Approve, reject, or feature this review."
            >
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isMutating || review.status === "approved"}
                            onClick={() => {
                                void onApprove();
                            }}
                            className="border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15"
                        >
                            <CheckCircle2
                                className="mr-1.5 size-3.5"
                                aria-hidden="true"
                            />
                            Approve
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isMutating}
                            onClick={() => {
                                void onToggleFeatured(!review.is_featured);
                            }}
                        >
                            <Star
                                className="mr-1.5 size-3.5 text-[#e2c387]"
                                aria-hidden="true"
                            />
                            {review.is_featured ? "Unfeature" : "Feature"}
                        </Button>
                    </div>

                    <div className="space-y-2 border-t border-[var(--border)] pt-4">
                        <FormField label="Rejection Reason (Optional)">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    value={rejectionReason}
                                    disabled={isMutating}
                                    onChange={(e) =>
                                        onRejectionReasonChange(e.target.value)
                                    }
                                    placeholder="Reason for rejection..."
                                />
                            )}
                        </FormField>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isMutating || review.status === "rejected"}
                            onClick={() => {
                                void onReject();
                            }}
                            className="w-full border-amber-500/40 text-amber-300 hover:bg-amber-500/15"
                        >
                            <XCircle
                                className="mr-1.5 size-3.5"
                                aria-hidden="true"
                            />
                            Reject Review
                        </Button>
                    </div>

                    {review.rejection_reason && (
                        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
                            <div className="font-medium">Rejection Reason</div>
                            <div className="mt-1">{review.rejection_reason}</div>
                        </div>
                    )}
                </div>
            </FormSection>

            <FormSection
                title="Audit Metadata"
                description="Submission and moderation history."
            >
                <div className="space-y-1.5 text-xs text-[var(--muted-foreground)]">
                    <div>
                        Status:{" "}
                        <span className="text-[var(--foreground)]">
                            {REVIEW_STATUS_LABELS[review.status]}
                        </span>
                    </div>
                    <div>
                        Source:{" "}
                        <span className="text-[var(--foreground)]">
                            {REVIEW_SOURCE_LABELS[review.source]}
                        </span>
                    </div>
                    <div>
                        Created:{" "}
                        <span className="text-[var(--foreground)]">
                            {formatDateTime(review.created_at)}
                        </span>
                    </div>
                    <div>
                        Updated:{" "}
                        <span className="text-[var(--foreground)]">
                            {formatDateTime(review.updated_at)}
                        </span>
                    </div>
                    <div>
                        Approved:{" "}
                        <span className="text-[var(--foreground)]">
                            {formatDateTime(review.approved_at)}
                        </span>
                    </div>
                    <div>
                        Rejected:{" "}
                        <span className="text-[var(--foreground)]">
                            {formatDateTime(review.rejected_at)}
                        </span>
                    </div>
                </div>
            </FormSection>
        </div>
    );
}