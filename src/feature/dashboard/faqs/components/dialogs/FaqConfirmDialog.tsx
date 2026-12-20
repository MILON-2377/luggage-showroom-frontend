"use client";

import type { ConfirmActionState } from "../../hooks/useAdminFaqManager";

export interface FaqConfirmDialogProps {
  action: ConfirmActionState;
  isSubmitting: boolean;
  serverError: string | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export function FaqConfirmDialog({
  action,
  isSubmitting,
  serverError,
  onClose,
  onConfirm,
}: FaqConfirmDialogProps) {
  if (action.type === "none") {
    return null;
  }

  const isDelete = action.type === "delete";

  const title = isDelete ? "Delete FAQ?" : "Restore FAQ?";

  const description = isDelete
    ? "This soft-deletes the FAQ so it disappears from public listings. You can restore it later from Include deleted."
    : "This restores the soft-deleted FAQ back into the active admin and public catalog.";

  const actionLabel = isDelete ? "Delete" : "Restore";

  const submittingLabel = isDelete ? "Deleting…" : "Restoring…";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="faq-confirm-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <h2
          id="faq-confirm-dialog-title"
          className="text-base font-semibold text-slate-900"
        >
          {title}
        </h2>

        <p className="mt-2 text-sm text-slate-600">{description}</p>

        <p className="mt-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800">
          {action.faq.question}
        </p>

        {serverError && (
          <div
            role="alert"
            className="mt-3 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
          >
            {serverError}
          </div>
        )}

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="rounded-md border border-slate-300 px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => void onConfirm()}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium text-white disabled:opacity-50 ${
              isDelete
                ? "bg-rose-600 hover:bg-rose-700"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            {isSubmitting ? submittingLabel : actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}