"use client";

import { useEffect, useRef, useState } from "react";

import type { FaqItem } from "../../types/faq.types";

export interface FaqRowActionsProps {
  faq: FaqItem;
  disabled?: boolean;
  onEdit: (faq: FaqItem) => void;
  onPublish: (faq: FaqItem) => void;
  onArchive: (faq: FaqItem) => void;
  onDelete: (faq: FaqItem) => void;
  onRestore: (faq: FaqItem) => void;
}

export function FaqRowActions({
  faq,
  disabled = false,
  onEdit,
  onPublish,
  onArchive,
  onDelete,
  onRestore,
}: FaqRowActionsProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDeleted = faq.deleted_at !== null;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const runAction = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <div ref={containerRef} className="relative inline-flex justify-end">
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Actions for ${faq.question}`}
        onClick={() => setOpen((prev) => !prev)}
        className="rounded border border-slate-200 px-2.5 py-1 text-xs font-semibold tracking-wider text-slate-700 hover:bg-slate-50 disabled:opacity-50"
      >
        •••
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-30 mt-1 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
        >
          {!isDeleted ? (
            <>
              <button
                type="button"
                role="menuitem"
                onClick={() => runAction(() => onEdit(faq))}
                className="block w-full px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Edit
              </button>

              {faq.status !== "published" && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(() => onPublish(faq))}
                  className="block w-full px-3 py-1.5 text-left text-xs font-medium text-emerald-700 hover:bg-emerald-50"
                >
                  Publish…
                </button>
              )}

              {faq.status !== "archived" && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(() => onArchive(faq))}
                  className="block w-full px-3 py-1.5 text-left text-xs font-medium text-amber-800 hover:bg-amber-50"
                >
                  Archive…
                </button>
              )}

              <div className="my-1 border-t border-slate-100" />

              <button
                type="button"
                role="menuitem"
                onClick={() => runAction(() => onDelete(faq))}
                className="block w-full px-3 py-1.5 text-left text-xs font-medium text-rose-700 hover:bg-rose-50"
              >
                Delete…
              </button>
            </>
          ) : (
            <button
              type="button"
              role="menuitem"
              onClick={() => runAction(() => onRestore(faq))}
              className="block w-full px-3 py-1.5 text-left text-xs font-medium text-emerald-700 hover:bg-emerald-50"
            >
              Restore…
            </button>
          )}
        </div>
      )}
    </div>
  );
}