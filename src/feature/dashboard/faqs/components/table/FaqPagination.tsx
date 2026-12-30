"use client";

import type { PaginationMetadata } from "../../types/faq.types";

export interface FaqPaginationProps {
  pagination: PaginationMetadata | null;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

export function FaqPagination({
  pagination,
  onPageChange,
  onPageSizeChange,
}: FaqPaginationProps) {
  if (!pagination || pagination.total_items === 0) {
    return null;
  }

  const start = (pagination.page - 1) * pagination.page_size + 1;
  const end = Math.min(
    pagination.page * pagination.page_size,
    pagination.total_items,
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
      <div>
        Showing <span className="font-medium text-slate-900">{start}</span>–
        <span className="font-medium text-slate-900">{end}</span> of{" "}
        <span className="font-medium text-slate-900">
          {pagination.total_items}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-1.5 text-xs">
          <span>Rows:</span>
          <select
            value={pagination.page_size}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!pagination.has_previous}
            onClick={() => onPageChange(pagination.page - 1)}
            className="rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-2 text-xs text-slate-700">
            Page {pagination.page} of {pagination.total_pages}
          </span>
          <button
            type="button"
            disabled={!pagination.has_next}
            onClick={() => onPageChange(pagination.page + 1)}
            className="rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}