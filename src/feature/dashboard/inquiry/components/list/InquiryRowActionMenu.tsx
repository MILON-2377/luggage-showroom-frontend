"use client";

import { useEffect, useRef, useState } from "react";
import {
    CheckCircle2,
    Loader2,
    MoreHorizontal,
    RotateCcw,
    Trash2,
    UserX,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    INQUIRY_STATUSES,
    INQUIRY_STATUS_LABELS,
} from "../../constants/inquiry.constants";
import type { InquiryStatus } from "../../types/inquiry.types";

type InquiryRowActionMenuProps = {
    inquiryId: string;
    inquiryNumber: string;
    currentStatus: InquiryStatus;
    hasAssignee: boolean;
    isMutating: boolean;
    isRowBusy: boolean;
    onUpdateStatus: (inquiryId: string, status: InquiryStatus) => void;
    onUnassign: (inquiryId: string) => void;
    onDelete: (inquiryId: string) => void;
    onRestore: (inquiryId: string) => void;
};

export function InquiryRowActionMenu({
    inquiryId,
    inquiryNumber,
    currentStatus,
    hasAssignee,
    isMutating,
    isRowBusy,
    onUpdateStatus,
    onUnassign,
    onDelete,
    onRestore,
}: InquiryRowActionMenuProps) {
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

    const otherStatuses = INQUIRY_STATUSES.filter(
        (status) => status !== currentStatus,
    );

    return (
        <div ref={menuRef} className="relative inline-block text-left">
            <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isMutating}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={`Actions for inquiry ${inquiryNumber}`}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="px-2"
            >
                {isRowBusy ? (
                    <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                    />
                ) : (
                    <MoreHorizontal className="size-4" aria-hidden="true" />
                )}
            </Button>

            {menuOpen && (
                <div
                    role="menu"
                    aria-label={`Actions for inquiry ${inquiryNumber}`}
                    className="absolute right-0 z-30 mt-1.5 w-48 origin-top-right rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
                >
                    <div className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                        Set Status
                    </div>

                    {otherStatuses.map((status) => (
                        <button
                            key={status}
                            type="button"
                            role="menuitem"
                            disabled={isMutating}
                            onClick={() => {
                                setMenuOpen(false);
                                onUpdateStatus(inquiryId, status);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--foreground)] transition-colors hover:bg-black/20 disabled:opacity-50"
                        >
                            <CheckCircle2
                                className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                                aria-hidden="true"
                            />
                            <span>{INQUIRY_STATUS_LABELS[status]}</span>
                        </button>
                    ))}

                    <div className="my-1 border-t border-[var(--border)]" />

                    {hasAssignee && (
                        <button
                            type="button"
                            role="menuitem"
                            disabled={isMutating}
                            onClick={() => {
                                setMenuOpen(false);
                                onUnassign(inquiryId);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--foreground)] transition-colors hover:bg-black/20 disabled:opacity-50"
                        >
                            <UserX
                                className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                                aria-hidden="true"
                            />
                            <span>Unassign</span>
                        </button>
                    )}

                    <button
                        type="button"
                        role="menuitem"
                        disabled={isMutating}
                        onClick={() => {
                            setMenuOpen(false);
                            onRestore(inquiryId);
                        }}
                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--foreground)] transition-colors hover:bg-black/20 disabled:opacity-50"
                    >
                        <RotateCcw
                            className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                            aria-hidden="true"
                        />
                        <span>Restore</span>
                    </button>

                    <button
                        type="button"
                        role="menuitem"
                        disabled={isMutating}
                        onClick={() => {
                            setMenuOpen(false);
                            onDelete(inquiryId);
                        }}
                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-red-400 transition-colors hover:bg-black/20 disabled:opacity-50"
                    >
                        <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>Delete</span>
                    </button>
                </div>
            )}
        </div>
    );
}