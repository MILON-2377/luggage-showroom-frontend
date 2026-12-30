"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationEllipsis,
} from "@/src/components/ui/pagination";

import { useLanguage } from "@/src/providers";

interface ProductPaginationProps {
  page: number;
  hasNext: boolean;
  hasPrevious: boolean;
  knownTotalPages: number;
  disabled?: boolean;
  onChange: (page: number) => void;
}

export default function ProductPagination({
  page,
  hasNext,
  hasPrevious,
  knownTotalPages,
  disabled = false,
  onChange,
}: ProductPaginationProps) {
  const { t } = useLanguage();
  const c = t.productPage;

  const currentPage = Math.max(1, page);
  const maxSelectablePage = Math.max(
    currentPage + (hasNext ? 1 : 0),
    knownTotalPages,
  );

  if (!hasPrevious && !hasNext && currentPage === 1) {
    return null;
  }

  const visiblePages = Array.from(
    new Set(
      [
        1,
        currentPage - 1,
        currentPage,
        currentPage + 1,
        maxSelectablePage,
      ].filter((value) => value >= 1 && value <= maxSelectablePage),
    ),
  ).sort((a, b) => a - b);

  const items: Array<{
    key: string;
    page?: number;
  }> = [];

  visiblePages.forEach((value, index) => {
    const previous = visiblePages[index - 1];

    if (previous !== undefined) {
      if (value - previous === 2) {
        items.push({
          key: `page-${previous + 1}`,
          page: previous + 1,
        });
      } else if (value - previous > 2) {
        items.push({
          key: `ellipsis-${value}`,
        });
      }
    }

    items.push({
      key: `page-${value}`,
      page: value,
    });
  });

  return (
    <div className="mt-10 border-t border-border pt-7">
      <Pagination aria-label={c.pagination}>
        <PaginationContent className="flex-wrap justify-center gap-1 sm:gap-1.5">
          <PaginationItem>
            <PaginationLink
              disabled={disabled || !hasPrevious || currentPage <= 1}
              onClick={() => {
                if (!disabled && hasPrevious && currentPage > 1) {
                  onChange(currentPage - 1);
                }
              }}
              aria-label={c.previous}
              className="gap-2 rounded-full border border-border bg-surface sm:w-auto sm:px-3"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">{c.previous}</span>
            </PaginationLink>
          </PaginationItem>

          {items.map((item) => (
            <PaginationItem key={item.key}>
              {item.page === undefined ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  isActive={item.page === currentPage}
                  disabled={disabled}
                  aria-label={`${c.page} ${item.page}`}
                  onClick={() => {
                    if (!disabled && item.page !== undefined) {
                      onChange(item.page);
                    }
                  }}
                  className="rounded-full"
                >
                  {item.page}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

          <PaginationItem>
            <PaginationLink
              disabled={disabled || !hasNext}
              onClick={() => {
                if (!disabled && hasNext) {
                  onChange(currentPage + 1);
                }
              }}
              aria-label={c.next}
              className="gap-2 rounded-full border border-border bg-surface sm:w-auto sm:px-3"
            >
              <span className="hidden sm:inline">{c.next}</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>

      <p
        aria-live="polite"
        className="mt-4 text-center text-xs tabular-nums text-secondary"
      >
        {c.page} {currentPage}
        {hasNext ? "+" : ""}
      </p>
    </div>
  );
}