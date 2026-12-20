"use client";

import type { FaqRecordStatus } from "../../types/faq.types";

const STATUS_STYLES: Record<FaqRecordStatus, string> = {
  published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  draft: "bg-amber-50 text-amber-800 border-amber-200",
  archived: "bg-slate-100 text-slate-600 border-slate-200",
};

export interface FaqStatusBadgeProps {
  status: FaqRecordStatus;
  isDeleted: boolean;
}

export function FaqStatusBadge({ status, isDeleted }: FaqStatusBadgeProps) {
  if (isDeleted) {
    return (
      <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700">
        Deleted
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}