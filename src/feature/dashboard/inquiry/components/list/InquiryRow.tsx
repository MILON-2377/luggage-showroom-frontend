"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    CheckCircle2,
    Loader2,
    MoreHorizontal,
    Paperclip,
    Package,
    RotateCcw,
    Trash2,
    UserX,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";

import {
    INQUIRY_SOURCE_LABELS,
    INQUIRY_STATUSES,
    INQUIRY_STATUS_BADGE_CLASSES,
    INQUIRY_STATUS_LABELS,
} from "../../constants/inquiry.constants";
import type {
    InquiryListItemResponse,
    InquiryStatus,
} from "../../types/inquiry.types";

type InquiryRowProps = {
    item: InquiryListItemResponse;
    isMutating: boolean;
    activeActionKey: string | null;
    onUpdateStatus: (inquiryId: string, status: InquiryStatus) => void;
    onUnassign: (inquiryId: string) => void;
    onDelete: (inquiryId: string) => void;
    onRestore: (inquiryId: string) => void;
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

function formatShortId(id: string | null): string {
    if (!id) return "Unassigned";
    return `${id.slice(0, 8)}…`;
}

export function InquiryRow({
    item,
    isMutating,
    activeActionKey,
    onUpdateStatus,
    onUnassign,
    onDelete,
    onRestore,
}: InquiryRowProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    const isRowBusy =
        activeActionKey !== null &&
        activeActionKey.startsWith(`${item.inquiry_id}:`);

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
        (status) => status !== item.status,
    );

    return (
        <tr className="transition-colors hover:bg-black/15">
            <td className="px-4 py-3">
                <Link
                    href={`/dashboard/inquiries/${item.inquiry_id}`}
                    className="font-mono text-[11px] font-medium text-[#e2c387] hover:underline"
                >
                    {item.inquiry_number}
                </Link>
                <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                    {formatShortDate(item.created_at)}
                </div>
            </td>

            <td className="px-4 py-3">
                <div className="font-medium text-[var(--foreground)]">
                    {item.customer_name}
                </div>
                <div className="text-[11px] text-[var(--muted-foreground)]">
                    {item.company_name ? `${item.company_name} · ` : ""}
                    {item.email}
                    {item.country ? ` (${item.country})` : ""}
                </div>
            </td>

            <td className="max-w-[220px] px-4 py-3">
                <div className="truncate text-[var(--foreground)]">
                    {item.subject || "No subject"}
                </div>
                <div className="mt-0.5 flex items-center gap-2.5 text-[11px] text-[var(--muted-foreground)]">
                    <span>{INQUIRY_SOURCE_LABELS[item.source]}</span>
                    <span className="inline-flex items-center gap-1">
                        <Package className="size-3" aria-hidden="true" />
                        {item.item_count}
                    </span>
                    {item.attachment_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                            <Paperclip className="size-3" aria-hidden="true" />
                            {item.attachment_count}
                        </span>
                    )}
                </div>
            </td>

            <td className="px-4 py-3">
                <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                        INQUIRY_STATUS_BADGE_CLASSES[item.status]
                    }`}
                >
                    {INQUIRY_STATUS_LABELS[item.status]}
                </span>
            </td>

            <td className="px-4 py-3 font-mono text-[11px] text-[var(--muted-foreground)]">
                {formatShortId(item.assigned_to)}
            </td>

            <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center justify-end gap-1.5">
                    <Link href={`/dashboard/inquiries/${item.inquiry_id}`}>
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
                            aria-label={`Actions for inquiry ${item.inquiry_number}`}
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
                                aria-label={`Actions for inquiry ${item.inquiry_number}`}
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
                                            onUpdateStatus(
                                                item.inquiry_id,
                                                status,
                                            );
                                        }}
                                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--foreground)] transition-colors hover:bg-black/20 disabled:opacity-50"
                                    >
                                        <CheckCircle2
                                            className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {INQUIRY_STATUS_LABELS[status]}
                                        </span>
                                    </button>
                                ))}

                                <div className="my-1 border-t border-[var(--border)]" />

                                {item.assigned_to && (
                                    <button
                                        type="button"
                                        role="menuitem"
                                        disabled={isMutating}
                                        onClick={() => {
                                            setMenuOpen(false);
                                            onUnassign(item.inquiry_id);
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
                                        onRestore(item.inquiry_id);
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
                                        onDelete(item.inquiry_id);
                                    }}
                                    className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-red-400 transition-colors hover:bg-black/20 disabled:opacity-50"
                                >
                                    <Trash2
                                        className="size-3.5 shrink-0"
                                        aria-hidden="true"
                                    />
                                    <span>Delete</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </td>
        </tr>
    );
}