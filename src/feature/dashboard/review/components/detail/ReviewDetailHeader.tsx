"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw, Star, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import {
    REVIEW_STATUS_BADGE_CLASSES,
    REVIEW_STATUS_LABELS,
} from "../../constants/review.constants";
import type { ReviewStatus } from "../../types/review.types";

type ReviewDetailHeaderProps = {
    reviewerName: string;
    title: string | null;
    status: ReviewStatus;
    isFeatured: boolean;
    isDeleted: boolean;
    isMutating: boolean;
    onRestore: () => Promise<void>;
    onDelete: () => Promise<void>;
};

export function ReviewDetailHeader({
    reviewerName,
    title,
    status,
    isFeatured,
    isDeleted,
    isMutating,
    onRestore,
    onDelete,
}: ReviewDetailHeaderProps) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                    <Link href="/dashboard/reviews">
                        <Button type="button" variant="ghost" size="sm">
                            <ArrowLeft
                                className="mr-1.5 size-4"
                                aria-hidden="true"
                            />
                            Reviews
                        </Button>
                    </Link>
                    <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                            REVIEW_STATUS_BADGE_CLASSES[status]
                        }`}
                    >
                        {REVIEW_STATUS_LABELS[status]}
                    </span>
                    {isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#e2c387]/40 bg-[#e2c387]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#e2c387]">
                            <Star className="size-3 fill-current" aria-hidden="true" />
                            Featured
                        </span>
                    )}
                    {isDeleted && (
                        <span className="inline-flex rounded-full border border-zinc-500/40 bg-zinc-500/15 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                            Deleted
                        </span>
                    )}
                </div>
                <h1 className="text-lg font-semibold text-[var(--foreground)]">
                    {title || `Review by ${reviewerName}`}
                </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {isDeleted ? (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isMutating}
                        onClick={() => {
                            void onRestore();
                        }}
                    >
                        <RotateCcw className="mr-1.5 size-3.5" aria-hidden="true" />
                        Restore
                    </Button>
                ) : (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isMutating}
                        onClick={() => {
                            void onDelete();
                        }}
                        className="text-red-400 hover:text-red-300"
                    >
                        <Trash2 className="mr-1.5 size-3.5" aria-hidden="true" />
                        Delete
                    </Button>
                )}
            </div>
        </div>
    );
}