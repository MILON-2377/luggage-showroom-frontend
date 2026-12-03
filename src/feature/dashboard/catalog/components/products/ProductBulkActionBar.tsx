"use client";

import { CheckSquare, X } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import type { ProductLifecycleAction } from "../../types/product-lifecycle.types";

type ProductBulkActionBarProps = {
    selectedIds: string[];
    onClearSelection: () => void;
    onBulkAction: (action: ProductLifecycleAction, productIds: string[]) => void;
    isMutating: boolean;
    activeBulkAction: ProductLifecycleAction | null;
};

const BULK_ACTIONS: readonly {
    action: ProductLifecycleAction;
    label: string;
    pendingLabel: string;
}[] = [
    { action: "publish", label: "Publish Selected", pendingLabel: "Publishing..." },
    {
        action: "unpublish",
        label: "Unpublish Selected",
        pendingLabel: "Unpublishing...",
    },
    { action: "archive", label: "Archive Selected", pendingLabel: "Archiving..." },
    { action: "restore", label: "Restore Selected", pendingLabel: "Restoring..." },
];

export function ProductBulkActionBar({
    selectedIds,
    onClearSelection,
    onBulkAction,
    isMutating,
    activeBulkAction,
}: ProductBulkActionBarProps) {
    const selectedCount = selectedIds.length;

    if (selectedCount === 0) {
        return null;
    }

    return (
        <div
            role="region"
            aria-label="Bulk product actions"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e2c387]/40 bg-[var(--surface)] px-4 py-3 shadow-sm"
        >
            <div className="flex items-center gap-2.5 text-xs">
                <span className="inline-flex size-6 items-center justify-center rounded-md bg-[#e2c387]/15 text-[#e2c387]">
                    <CheckSquare className="size-3.5" aria-hidden="true" />
                </span>
                <span className="font-medium text-[var(--foreground)]">
                    {selectedCount} product{selectedCount === 1 ? "" : "s"} selected
                </span>
                <button
                    type="button"
                    onClick={onClearSelection}
                    disabled={isMutating}
                    className="inline-flex items-center gap-1 text-[11px] text-[var(--muted-foreground)] underline-offset-2 hover:text-[var(--foreground)] hover:underline disabled:opacity-50"
                >
                    <X className="size-3" aria-hidden="true" />
                    Clear
                </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {BULK_ACTIONS.map(({ action, label, pendingLabel }) => (
                    <Button
                        key={action}
                        type="button"
                        variant={action === "publish" ? "default" : "outline"}
                        size="sm"
                        disabled={isMutating}
                        onClick={() => onBulkAction(action, selectedIds)}
                    >
                        {activeBulkAction === action ? pendingLabel : label}
                    </Button>
                ))}
            </div>
        </div>
    );
}