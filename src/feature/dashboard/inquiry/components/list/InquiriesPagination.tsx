"use client";

import { Button } from "@/src/components/ui/button";
import type { PaginationMetadata } from "../../types/inquiry.types";

type InquiriesPaginationProps = {
    pagination: PaginationMetadata;
    isFetching: boolean;
    onPageChange: (nextPage: number) => void;
};

export function InquiriesPagination({
    pagination,
    isFetching,
    onPageChange,
}: InquiriesPaginationProps) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs">
            <span className="text-[var(--muted-foreground)]">
                Page {pagination.page} of {Math.max(1, pagination.total_pages)} (
                {pagination.total_items} total)
            </span>

            <div className="flex items-center gap-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!pagination.has_previous || isFetching}
                    onClick={() => onPageChange(Math.max(1, pagination.page - 1))}
                >
                    Previous
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!pagination.has_next || isFetching}
                    onClick={() => onPageChange(pagination.page + 1)}
                >
                    Next
                </Button>
            </div>
        </div>
    );
}