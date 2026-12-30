"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    Archive,
    EyeOff,
    Globe,
    Loader2,
    MoreHorizontal,
    RotateCcw,
    type LucideIcon,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";

import type { ProductLifecycleAction } from "../../types/product-lifecycle.types";
import type {
    ProductListItemResponse,
    RecordStatus,
} from "../../types/product.types";

type ProductRowProps = {
    item: ProductListItemResponse;
    selected: boolean;
    onToggleSelect: (productId: string) => void;
    onRunAction: (productId: string, action: ProductLifecycleAction) => void;
    isMutating: boolean;
    activeActionKey: string | null;
    canUpdate?: boolean;
};

const ACTION_META: Record<
    ProductLifecycleAction,
    { label: string; pendingLabel: string; icon: LucideIcon; destructive?: boolean }
> = {
    publish: {
        label: "Publish",
        pendingLabel: "Publishing...",
        icon: Globe,
    },
    unpublish: {
        label: "Move to Draft",
        pendingLabel: "Moving to Draft...",
        icon: EyeOff,
    },
    archive: {
        label: "Archive",
        pendingLabel: "Archiving...",
        icon: Archive,
        destructive: true,
    },
    restore: {
        label: "Restore to Draft",
        pendingLabel: "Restoring...",
        icon: RotateCcw,
    },
};

function formatPrice(
    startingPrice: string | number | null,
    currency: string | null,
): string {
    if (
        startingPrice === null ||
        startingPrice === undefined ||
        startingPrice === ""
    ) {
        return "—";
    }
    const numeric = Number(startingPrice);
    const formatted = Number.isFinite(numeric)
        ? numeric.toFixed(2)
        : String(startingPrice);
    return currency ? `${currency} ${formatted}` : formatted;
}

function getAvailableRowActions(status: RecordStatus): ProductLifecycleAction[] {
    if (status === "published") {
        return ["unpublish", "archive"];
    }
    if (status === "archived") {
        return ["restore"];
    }
    return ["publish", "archive"];
}

export function ProductRow({
    item,
    selected,
    onToggleSelect,
    onRunAction,
    isMutating,
    activeActionKey,
    canUpdate = true,
}: ProductRowProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    const rowActions = getAvailableRowActions(item.status);
    const activeRowAction = rowActions.find(
        (action) => activeActionKey === `${item.product_id}:${action}`,
    );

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
        <tr
            className={`transition-colors hover:bg-black/15 ${
                selected ? "bg-[#e2c387]/5" : ""
            }`}
        >
            {canUpdate && <td className="w-10 px-4 py-3">
                <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => onToggleSelect(item.product_id)}
                    aria-label={`Select ${item.name}`}
                    className="size-4 cursor-pointer rounded border-[var(--border)] accent-[#e2c387]"
                />
            </td>}

            <td className="px-4 py-3">
                <div className="font-medium text-[var(--foreground)]">
                    {item.name}
                </div>
                <div className="text-[11px] text-[var(--muted-foreground)]">
                    {item.slug}
                    {item.is_featured ? " · Featured" : ""}
                </div>
            </td>

            <td className="px-4 py-3 font-mono text-[11px] text-[var(--foreground)]">
                {item.product_code}
            </td>

            <td className="px-4 py-3 text-[var(--foreground)]">
                {item.category.name}
            </td>

            <td className="px-4 py-3 text-[var(--foreground)]">
                {formatPrice(item.starting_price, item.currency)}
            </td>

            <td className="px-4 py-3">
                <span className="inline-flex rounded-full border border-[#e2c387]/35 bg-[#e2c387]/10 px-2 py-0.5 text-[11px] capitalize text-[#e2c387]">
                    {item.status}
                </span>
            </td>

            <td className="px-4 py-3 text-[var(--muted-foreground)]">
                {item.display_order}
            </td>

            {canUpdate && <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center justify-end gap-1.5">
                    <Link
                        href={`/dashboard/catalog/products/${item.product_id}/edit`}
                    >
                        <Button type="button" variant="outline" size="sm">
                            Edit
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
                            aria-label={`Status actions for ${item.name}`}
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="px-2"
                        >
                            {activeRowAction ? (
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
                                aria-label={`Lifecycle actions for ${item.name}`}
                                className="absolute right-0 z-30 mt-1.5 w-44 origin-top-right rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
                            >
                                {rowActions.map((action) => {
                                    const meta = ACTION_META[action];
                                    const Icon = meta.icon;
                                    const isRunning =
                                        activeActionKey ===
                                        `${item.product_id}:${action}`;

                                    return (
                                        <button
                                            key={action}
                                            type="button"
                                            role="menuitem"
                                            disabled={isMutating}
                                            onClick={() => {
                                                setMenuOpen(false);
                                                onRunAction(
                                                    item.product_id,
                                                    action,
                                                );
                                            }}
                                            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-black/20 disabled:opacity-50 ${
                                                meta.destructive
                                                    ? "text-red-400"
                                                    : "text-[var(--foreground)]"
                                            }`}
                                        >
                                            <Icon
                                                className="size-3.5 shrink-0"
                                                aria-hidden="true"
                                            />
                                            <span>
                                                {isRunning
                                                    ? meta.pendingLabel
                                                    : meta.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </td>}
        </tr>
    );
}
