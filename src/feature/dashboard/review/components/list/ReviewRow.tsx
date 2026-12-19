"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    CheckCircle2,
    Loader2,
    MoreHorizontal,
    RotateCcw,
    Star,
    Trash2,
    XCircle,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";

import {
    REVIEW_SOURCE_LABELS,
    REVIEW_STATUS_BADGE_CLASSES,
    REVIEW_STATUS_LABELS,
} from "../../constants/review.constants";
import type { AdminReviewResponse } from "../../types/review.types";

type ReviewRowProps = {
    item: AdminReviewResponse;
    isMutating: boolean;
    activeActionKey: string | null;
    onApprove: (reviewId: string) => void;
    onReject: (reviewId: string, reason?: string) => void;
    onToggleFeatured: (reviewId: string, isFeatured: boolean) => void;
    onDelete: (reviewId: string) => void;
    onRestore: (reviewId: string) => void;
};

function formatShortDate(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export function ReviewRow({
    item,
    isMutating,
    activeActionKey,
    onApprove,
    onReject,
    onToggleFeatured,
    onDelete,
    onRestore,
}: ReviewRowProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    const isRowBusy =
        activeActionKey !== null &&
        activeActionKey.startsWith(`${item.review_id}:`);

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

    return (
        <tr className="transition-colors hover:bg-black/15">
            <td className="px-4 py-3">
                <div className="font-medium text-[var(--foreground)]">
                    {item.reviewer_name}
                </div>
                <div className="text-[11px] text-[var(--muted-foreground)]">
                    {item.company_name ? `${item.company_name} · ` : ""}
                    {item.reviewer_email || "No email"}
                    {item.country ? ` (${item.country})` : ""}
                </div>
            </td>

            <td className="max-w-[260px] px-4 py-3">
                <div className="truncate font-medium text-[var(--foreground)]">
                    {item.title || "Untitled Review"}
                </div>
                <div className="line-clamp-1 text-[11px] text-[var(--muted-foreground)]">
                    {item.message}
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-[10px] text-[var(--muted-foreground)]">
                    <span>{REVIEW_SOURCE_LABELS[item.source]}</span>
                    <span>·</span>
                    <span>Order #{item.display_order}</span>
                    <span>·</span>
                    <span>{formatShortDate(item.created_at)}</span>
                </div>
            </td>

            <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#e2c387]">
                    <Star className="size-3.5 fill-current" aria-hidden="true" />
                    {item.rating}/5
                </span>
            </td>

            <td className="px-4 py-3">
                <div className="flex flex-wrap items-center gap-1.5">
                    <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                            REVIEW_STATUS_BADGE_CLASSES[item.status]
                        }`}
                    >
                        {REVIEW_STATUS_LABELS[item.status]}
                    </span>
                    {item.is_featured && (
                        <span className="inline-flex rounded-full border border-[#e2c387]/40 bg-[#e2c387]/15 px-2 py-0.5 text-[10px] font-medium text-[#e2c387]">
                            Featured
                        </span>
                    )}
                    {item.deleted_at && (
                        <span className="inline-flex rounded-full border border-zinc-500/40 bg-zinc-500/15 px-2 py-0.5 text-[10px] font-medium text-zinc-300">
                            Deleted
                        </span>
                    )}
                </div>
            </td>

            <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center justify-end gap-1.5">
                    <Link href={`/dashboard/reviews/${item.review_id}`}>
                        <Button type="button" variant="outline" size="sm">
                            View
                        </Button>
                    </Link>

                    <div ref={menuRef} className="relative inline-block text-left">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isMutating}
                            aria-haspopup="menu"
                            aria-expanded={menuOpen}
                            aria-label={`Actions for review by ${item.reviewer_name}`}
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="px-2"
                        >
                            {isRowBusy ? (
                                <Loader2
                                    className="size-4 animate-spin"
                                    aria-hidden="true"
                                />
                            ) : (
                                <MoreHorizontal
                                    className="size-4"
                                    aria-hidden="true"
                                />
                            )}
                        </Button>

                        {menuOpen && (
                            <div
                                role="menu"
                                aria-label={`Actions for review by ${item.reviewer_name}`}
                                className="absolute right-0 z-30 mt-1.5 w-48 origin-top-right rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
                            >
                                {item.status !== "approved" && (
                                    <button
                                        type="button"
                                        role="menuitem"
                                        disabled={isMutating}
                                        onClick={() => {
                                            setMenuOpen(false);
                                            onApprove(item.review_id);
                                        }}
                                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-emerald-300 transition-colors hover:bg-black/20 disabled:opacity-50"
                                    >
                                        <CheckCircle2
                                            className="size-3.5 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>Approve</span>
                                    </button>
                                )}

                                {item.status !== "rejected" && (
                                    <button
                                        type="button"
                                        role="menuitem"
                                        disabled={isMutating}
                                        onClick={() => {
                                            setMenuOpen(false);
                                            onReject(item.review_id);
                                        }}
                                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-amber-300 transition-colors hover:bg-black/20 disabled:opacity-50"
                                    >
                                        <XCircle
                                            className="size-3.5 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>Reject</span>
                                    </button>
                                )}

                                <button
                                    type="button"
                                    role="menuitem"
                                    disabled={isMutating}
                                    onClick={() => {
                                        setMenuOpen(false);
                                        onToggleFeatured(
                                            item.review_id,
                                            !item.is_featured,
                                        );
                                    }}
                                    className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--foreground)] transition-colors hover:bg-black/20 disabled:opacity-50"
                                >
                                    <Star
                                        className="size-3.5 shrink-0 text-[#e2c387]"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        {item.is_featured
                                            ? "Unfeature"
                                            : "Feature"}
                                    </span>
                                </button>

                                <div className="my-1 border-t border-[var(--border)]" />

                                {item.deleted_at ? (
                                    <button
                                        type="button"
                                        role="menuitem"
                                        disabled={isMutating}
                                        onClick={() => {
                                            setMenuOpen(false);
                                            onRestore(item.review_id);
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
                                            onDelete(item.review_id);
                                        }}
                                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-red-400 transition-colors hover:bg-black/20 disabled:opacity-50"
                                    >
                                        <Trash2
                                            className="size-3.5 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>Delete</span>
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </td>
        </tr>
    );
}