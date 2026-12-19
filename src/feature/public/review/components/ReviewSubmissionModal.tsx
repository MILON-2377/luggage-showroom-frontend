"use client";

import { useEffect } from "react";
import { useLanguage } from "@/src/providers";

import { ReviewSubmissionForm } from "./ReviewSubmissionForm";

type ReviewSubmissionModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmitted?: () => void;
};

export function ReviewSubmissionModal({
  open,
  onClose,
  onSubmitted,
}: ReviewSubmissionModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.reviewsPage.dialog}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.reviewsPage.close}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border text-sm text-secondary transition-colors hover:border-primary hover:text-primary"
        >
          ×
        </button>

        <ReviewSubmissionForm onSubmitted={onSubmitted} />
      </div>
    </div>
  );
}