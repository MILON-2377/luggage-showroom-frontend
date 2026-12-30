"use client";

import type { ConfirmActionState } from "../../hooks/useAdminFaqManager";

export interface FaqConfirmDialogProps {
  action: ConfirmActionState;
  isSubmitting: boolean;
  serverError: string | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

const DIALOG_COPY = {
  delete: {
    title: "Delete FAQ?",
    body: "This soft-deletes the FAQ so it disappears from public listings. You can restore it later from Include deleted.",
    confirmLabel: "Delete",
    pendingLabel: "Deleting…",
    buttonClass: "bg-rose-600 hover:bg-rose-700",
  },
  restore: {
    title: "Restore FAQ?",
    body: "This restores the soft-deleted FAQ back into the active admin catalog.",
    confirmLabel: "Restore",
    pendingLabel: "Restoring…",
    buttonClass: "bg-emerald-600 hover:bg-emerald-700",
  },
  publish: {
    title: "Publish FAQ?",
    body: "This sets the FAQ status to published so it becomes visible on the public FAQ page.",
    confirmLabel: "Publish",
    pendingLabel: "Publishing…",
    buttonClass: "bg-emerald-600 hover:bg-emerald-700",
  },
  archive: {
    title: "Archive FAQ?",
    body: "This moves the FAQ to archived so it is hidden from public listings while staying in admin history.",
    confirmLabel: "Archive",
    pendingLabel: "Archiving…",
    buttonClass: "bg-amber-600 hover:bg-amber-700",
  },
} as const;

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

  const copy = DIALOG_COPY[action.type];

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
          {copy.title}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{copy.body}</p>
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
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium text-white disabled:opacity-50 ${copy.buttonClass}`}
          >
            {isSubmitting ? copy.pendingLabel : copy.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}