// src/feature/dashboard/quotation/components/QuotationRowMenu.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import {
    Ban,
    CalendarPlus,
    Loader2,
    MoreHorizontal,
    RotateCcw,
    Send,
    Trash2,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";

import type { QuotationListItemResponse } from "../../types/quotation.types";

type QuotationRowMenuProps = {
    item: QuotationListItemResponse;
    isMutating: boolean;
    isRowBusy: boolean;
    onSend: (quotationId: string) => void;
    onExtendValidity: (item: QuotationListItemResponse) => void;
    onCancel: (item: QuotationListItemResponse) => void;
    onDelete: (quotationId: string) => void;
    onRestore: (quotationId: string) => void;
};

export function QuotationRowMenu({
    item,
    isMutating,
    isRowBusy,
    onSend,
    onExtendValidity,
    onCancel,
    onDelete,
    onRestore,
}: QuotationRowMenuProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!menuOpen) return;

        function handlePointerDown(event: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setMenuOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    const isDeleted = Boolean(item.deleted_at);

    return (
        <div ref={menuRef} className="relative inline-block text-left">
            <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isMutating}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={`Actions for quotation ${item.quotation_number}`}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="px-2"
            >
                {isRowBusy ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                    <MoreHorizontal className="size-4" aria-hidden="true" />
                )}
            </Button>

            {menuOpen && (
                <div
                    role="menu"
                    aria-label={`Actions for quotation ${item.quotation_number}`}
                    className="absolute right-0 z-30 mt-1.5 w-48 origin-top-right rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
                >
                    {!isDeleted && item.status === "draft" && (
                        <button
                            type="button"
                            role="menuitem"
                            disabled={isMutating}
                            onClick={() => {
                                setMenuOpen(false);
                                onSend(item.quotation_id);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--foreground)] transition-colors hover:bg-black/20 disabled:opacity-50"
                        >
                            <Send
                                className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                                aria-hidden="true"
                            />
                            <span>Send Quotation</span>
                        </button>
                    )}

                    {!isDeleted && (
                        <button
                            type="button"
                            role="menuitem"
                            disabled={isMutating}
                            onClick={() => {
                                setMenuOpen(false);
                                onExtendValidity(item);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--foreground)] transition-colors hover:bg-black/20 disabled:opacity-50"
                        >
                            <CalendarPlus
                                className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                                aria-hidden="true"
                            />
                            <span>Extend Validity</span>
                        </button>
                    )}

                    {!isDeleted &&
                        item.status !== "cancelled" &&
                        item.status !== "accepted" && (
                            <button
                                type="button"
                                role="menuitem"
                                disabled={isMutating}
                                onClick={() => {
                                    setMenuOpen(false);
                                    onCancel(item);
                                }}
                                className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-amber-300 transition-colors hover:bg-black/20 disabled:opacity-50"
                            >
                                <Ban className="size-3.5 shrink-0" aria-hidden="true" />
                                <span>Cancel Quotation</span>
                            </button>
                        )}

                    <div className="my-1 border-t border-[var(--border)]" />

                    {isDeleted ? (
                        <button
                            type="button"
                            role="menuitem"
                            disabled={isMutating}
                            onClick={() => {
                                setMenuOpen(false);
                                onRestore(item.quotation_id);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--foreground)] transition-colors hover:bg-black/20 disabled:opacity-50"
                        >
                            <RotateCcw
                                className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                                aria-hidden="true"
                            />
                            <span>Restore</span>
                        </button>
                    ) : (
                        <button
                            type="button"
                            role="menuitem"
                            disabled={isMutating}
                            onClick={() => {
                                setMenuOpen(false);
                                onDelete(item.quotation_id);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-red-400 transition-colors hover:bg-black/20 disabled:opacity-50"
                        >
                            <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
                            <span>Delete</span>
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}