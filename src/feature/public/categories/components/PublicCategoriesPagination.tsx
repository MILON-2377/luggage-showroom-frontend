"use client";

import { Button } from "@/src/components/ui/button";

export interface PublicCategoriesPaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  hasPrevious: boolean;
  hasNext: boolean;
  isFetching: boolean;
  onPageChange: (nextPage: number) => void;
}

export function PublicCategoriesPagination({
  page,
  totalPages,
  totalItems,
  hasPrevious,
  hasNext,
  isFetching,
  onPageChange,
}: PublicCategoriesPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <p className="text-xs text-muted-foreground">
        Page {page} of {totalPages} ({totalItems} total)
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!hasPrevious || isFetching}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!hasNext || isFetching}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}