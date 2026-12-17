"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

import { Button } from "@/src/components/ui/button";

interface QuotationModalShellProps {
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
  children: React.ReactNode;
}

export default function QuotationModalShell({
  open,
  title,
  description,
  onClose,
  children,
}: QuotationModalShellProps) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quotation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-border bg-background p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id="quotation-modal-title"
              className="font-serif text-2xl font-normal text-primary"
            >
              {title}
            </h3>
            <p className="mt-1 text-xs leading-5 text-secondary">
              {description}
            </p>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close modal"
            className="size-8 shrink-0 rounded-full text-secondary"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}