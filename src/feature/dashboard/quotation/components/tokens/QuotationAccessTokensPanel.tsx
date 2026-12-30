// src/feature/dashboard/quotation/components/QuotationAccessTokensPanel.tsx
"use client";

import { useState } from "react";
import { Check, Copy, KeyRound, ShieldOff, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import {
    useCreateQuotationAccessTokenMutation,
    useQuotationAccessTokensQuery,
    useRevokeAllQuotationAccessTokensMutation,
    useRevokeQuotationAccessTokenMutation,
} from "../../hooks/useQuotations";
import type { CreateQuotationAccessTokenResponse } from "../../types/quotation.types";

type QuotationAccessTokensPanelProps = {
    quotationId: string;
};

function formatDateTime(iso: string | null): string {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export function QuotationAccessTokensPanel({
    quotationId,
}: QuotationAccessTokensPanelProps) {
    const [newlyCreatedToken, setNewlyCreatedToken] =
        useState<CreateQuotationAccessTokenResponse | null>(null);
    const [copied, setCopied] = useState(false);
    const [actionError, setActionError] = useState<string | null>(null);

    const tokensQuery = useQuotationAccessTokensQuery(quotationId);
    const createTokenMutation =
        useCreateQuotationAccessTokenMutation(quotationId);
    const revokeTokenMutation =
        useRevokeQuotationAccessTokenMutation(quotationId);
    const revokeAllMutation =
        useRevokeAllQuotationAccessTokensMutation(quotationId);

    const isMutating =
        createTokenMutation.isPending ||
        revokeTokenMutation.isPending ||
        revokeAllMutation.isPending;

    async function handleCreateToken() {
        setActionError(null);
        try {
            const created = await createTokenMutation.mutateAsync();
            setNewlyCreatedToken(created);
            setCopied(false);
        } catch (err) {
            setActionError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to create access token.",
            );
        }
    }

    async function handleRevokeOne(tokenId: string) {
        setActionError(null);
        try {
            await revokeTokenMutation.mutateAsync(tokenId);
        } catch (err) {
            setActionError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to revoke access token.",
            );
        }
    }

    async function handleRevokeAll() {
        setActionError(null);
        try {
            await revokeAllMutation.mutateAsync();
            setNewlyCreatedToken(null);
        } catch (err) {
            setActionError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to revoke all access tokens.",
            );
        }
    }

    async function handleCopyToken(token: string) {
        await navigator.clipboard.writeText(token);
        setCopied(true);
    }

    const items = tokensQuery.data?.items ?? [];

    return (
        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Customer Access Tokens
                    </h2>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Generate or revoke shareable access tokens for viewing this quotation.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    {items.some((t) => !t.revoked_at) && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isMutating}
                            onClick={handleRevokeAll}
                            className="border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20"
                        >
                            <ShieldOff
                                className="mr-1.5 size-3.5"
                                aria-hidden="true"
                            />
                            Revoke All
                        </Button>
                    )}

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isMutating}
                        onClick={handleCreateToken}
                        className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                    >
                        <KeyRound className="mr-1.5 size-3.5" aria-hidden="true" />
                        Generate Token
                    </Button>
                </div>
            </div>

            {actionError && (
                <CatalogErrorState
                    variant="banner"
                    error={actionError}
                    fallbackMessage={actionError}
                />
            )}

            {newlyCreatedToken && (
                <div className="rounded-lg border border-[#e2c387]/40 bg-[#e2c387]/10 p-3 text-xs">
                    <div className="font-medium text-[#e2c387]">
                        New Access Token Generated (copy now)
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 rounded border border-[var(--border)] bg-black/30 px-2.5 py-1.5 font-mono text-[11px] text-[var(--foreground)]">
                        <span className="truncate">
                            {newlyCreatedToken.access_token}
                        </span>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                                void handleCopyToken(
                                    newlyCreatedToken.access_token,
                                )
                            }
                            className="h-6 px-2"
                        >
                            {copied ? (
                                <Check className="size-3.5 text-emerald-400" />
                            ) : (
                                <Copy className="size-3.5" />
                            )}
                        </Button>
                    </div>
                </div>
            )}

            {tokensQuery.isLoading ? (
                <CatalogSkeleton variant="table" rows={3} />
            ) : tokensQuery.isError ? (
                <CatalogErrorState
                    error={tokensQuery.error}
                    fallbackMessage="Unable to load access tokens."
                    onRetry={() => void tokensQuery.refetch()}
                />
            ) : items.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No access tokens generated for this quotation.
                </p>
            ) : (
                <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                    <table className="w-full border-collapse text-left text-xs">
                        <thead>
                            <tr className="border-b border-[var(--border)] bg-black/15 text-[var(--muted-foreground)]">
                                <th className="px-3 py-2 font-medium">Token ID</th>
                                <th className="px-3 py-2 font-medium">Created</th>
                                <th className="px-3 py-2 font-medium">Expires</th>
                                <th className="px-3 py-2 font-medium">
                                    Last Accessed
                                </th>
                                <th className="px-3 py-2 font-medium">Status</th>
                                <th className="px-3 py-2 text-right font-medium">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)]">
                            {items.map((token) => (
                                <tr key={token.token_id}>
                                    <td className="px-3 py-2 font-mono text-[11px]">
                                        {token.token_id.slice(0, 8)}…
                                    </td>
                                    <td className="px-3 py-2 text-[var(--muted-foreground)]">
                                        {formatDateTime(token.created_at)}
                                    </td>
                                    <td className="px-3 py-2 text-[var(--muted-foreground)]">
                                        {formatDateTime(token.expires_at)}
                                    </td>
                                    <td className="px-3 py-2 text-[var(--muted-foreground)]">
                                        {formatDateTime(token.last_accessed_at)}
                                    </td>
                                    <td className="px-3 py-2">
                                        {token.revoked_at ? (
                                            <span className="rounded-full border border-red-500/30 bg-red-500/15 px-2 py-0.5 text-[10px] text-red-300">
                                                Revoked
                                            </span>
                                        ) : (
                                            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                                                Active
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-3 py-2 text-right">
                                        {!token.revoked_at && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                disabled={isMutating}
                                                onClick={() =>
                                                    void handleRevokeOne(
                                                        token.token_id,
                                                    )
                                                }
                                                className="h-7 px-2 text-red-400 hover:text-red-300"
                                            >
                                                <Trash2
                                                    className="size-3.5"
                                                    aria-hidden="true"
                                                />
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}