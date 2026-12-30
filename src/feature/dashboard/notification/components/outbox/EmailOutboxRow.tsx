"use client";

import type { AdminEmailOutboxItemResponse } from "../../types/notification.types";

type EmailOutboxRowProps = {
    item: AdminEmailOutboxItemResponse;
    isRetrying: boolean;
    hasRowError: boolean;
    onRetry: (emailOutboxId: string) => void;
};

export function EmailOutboxRow({
    item,
    isRetrying,
    hasRowError,
    onRetry,
}: EmailOutboxRowProps) {
    return (
        <tr>
            <td className="px-4 py-2.5 font-mono text-xs">{item.provider}</td>
            <td className="px-4 py-2.5 font-mono text-xs">{item.status}</td>
            <td className="px-4 py-2.5 font-mono text-xs tabular-nums">
                {item.attempt_count}/{item.max_attempts}
            </td>
            <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">
                {new Date(item.next_attempt_at).toLocaleString()}
            </td>
            <td className="px-4 py-2.5 text-xs text-destructive">
                {hasRowError
                    ? item.last_error ?? "Retry rejected."
                    : item.last_error ?? "—"}
            </td>
            <td className="px-4 py-2.5 text-right">
                <button
                    type="button"
                    disabled={isRetrying}
                    onClick={() => onRetry(item.email_outbox_id)}
                    className="rounded border border-border px-2.5 py-1 text-xs hover:bg-muted disabled:opacity-50"
                >
                    {isRetrying ? "Retrying..." : "Retry"}
                </button>
            </td>
        </tr>
    );
}