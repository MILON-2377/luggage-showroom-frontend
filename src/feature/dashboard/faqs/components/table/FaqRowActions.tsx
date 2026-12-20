"use client";

import type { FaqItem } from "../../types/faq.types";

export interface FaqRowActionsProps {
  faq: FaqItem;
  disabled?: boolean;
  onEdit: (faq: FaqItem) => void;
  onDelete: (faq: FaqItem) => void;
  onRestore: (faq: FaqItem) => void;
}

export function FaqRowActions({
  faq,
  disabled = false,
  onEdit,
  onDelete,
  onRestore,
}: FaqRowActionsProps) {
  const isDeleted = faq.deleted_at !== null;

  return (
    <div className="flex items-center justify-end gap-2">
      {!isDeleted ? (
        <>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onEdit(faq)}
            className="rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Edit
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onDelete(faq)}
            className="rounded border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 disabled:opacity-50"
          >
            Delete
          </button>
        </>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => onRestore(faq)}
          className="rounded border border-emerald-200 px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50 disabled:opacity-50"
        >
          Restore
        </button>
      )}
    </div>
  );
}