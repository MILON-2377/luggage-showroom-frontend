"use client";

import { ErrorAlert } from "@/src/feature/common/components/feedback";

import { useEmailOutboxActions } from "../../hooks/useEmailOutboxActions";
import { useEmailOutboxFilters } from "../../hooks/useEmailOutboxFilters";
import { useEmailOutboxList } from "../../hooks/useNotifications";
import { EmailOutboxFiltersBar } from "./EmailOutboxFiltersBar";
import { EmailOutboxRow } from "./EmailOutboxRow";

export function EmailOutboxTable() {
    const filters = useEmailOutboxFilters(20);
    const listQuery = useEmailOutboxList(filters.params);
    const actions = useEmailOutboxActions();

    const items = listQuery.data?.items ?? [];
    const pagination = listQuery.data?.pagination;

    return (
        <div className="space-y-4">
            <EmailOutboxFiltersBar
                status={filters.status}
                provider={filters.provider}
                onStatusChange={(value) => {
                    actions.clearRetryError();
                    filters.setStatus(value);
                }}
                onProviderChange={(value) => {
                    actions.clearRetryError();
                    filters.setProvider(value);
                }}
                onReset={() => {
                    actions.clearRetryError();
                    filters.resetFilters();
                }}
            />

            {listQuery.isError && (
                <ErrorAlert
                    error={listQuery.error}
                    fallback="Failed to load email outbox."
                    onRetry={() => void listQuery.refetch()}
                />
            )}

            {actions.isError && (
                <ErrorAlert
                    error={actions.error}
                    fallback="Email outbox record cannot be retried."
                    onDismiss={actions.clearRetryError}
                />
            )}

            <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
                            <tr>
                                <th className="px-4 py-2.5">Provider</th>
                                <th className="px-4 py-2.5">Status</th>
                                <th className="px-4 py-2.5">Attempts</th>
                                <th className="px-4 py-2.5">Next Attempt</th>
                                <th className="px-4 py-2.5">Error</th>
                                <th className="px-4 py-2.5 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {listQuery.isLoading ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-8 text-center text-muted-foreground"
                                    >
                                        Loading outbox items...
                                    </td>
                                </tr>
                            ) : items.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-8 text-center text-muted-foreground"
                                    >
                                        No email outbox records found.
                                    </td>
                                </tr>
                            ) : (
                                items.map((item) => (
                                    <EmailOutboxRow
                                        key={item.email_outbox_id}
                                        item={item}
                                        isRetrying={
                                            actions.isPending &&
                                            actions.activeRetryId === item.email_outbox_id
                                        }
                                        hasRowError={
                                            actions.isError &&
                                            actions.retryErrorId === item.email_outbox_id
                                        }
                                        onRetry={actions.handleRetry}
                                    />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {pagination && (
                    <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
                        <span>
                            Page {pagination.page} of {Math.max(1, pagination.total_pages)} (
                            {pagination.total_items} total)
                        </span>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                disabled={!pagination.has_previous}
                                onClick={() => filters.setPage(pagination.page - 1)}
                                className="rounded border border-border px-2.5 py-1 disabled:opacity-50"
                            >
                                Previous
                            </button>
                            <button
                                type="button"
                                disabled={!pagination.has_next}
                                onClick={() => filters.setPage(pagination.page + 1)}
                                className="rounded border border-border px-2.5 py-1 disabled:opacity-50"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}