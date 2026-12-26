"use client";

import { useState } from "react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

import type { PasskeyCredentialItem } from "../../types/auth-security.types";

function formatTimestamp(value: string): string {
    const timestamp = new Date(value);
    return Number.isNaN(timestamp.getTime())
        ? "Unknown"
        : `${timestamp.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

interface PasskeyItemRowProps {
    passkey: PasskeyCredentialItem;
    isRenaming: boolean;
    isRevoking: boolean;
    onRename: (credentialId: string, name: string) => Promise<void>;
    onRevoke: (credentialId: string) => Promise<void>;
}

export function PasskeyItemRow({
    passkey,
    isRenaming,
    isRevoking,
    onRename,
    onRevoke,
}: PasskeyItemRowProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState(passkey.name ?? "");
    const [error, setError] = useState<string | null>(null);

    const handleSaveRename = async () => {
        const trimmed = draftName.trim();
        if (!trimmed) {
            setError("Passkey name is required.");
            return;
        }
        setError(null);
        try {
            await onRename(passkey.id, trimmed);
            setIsEditing(false);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to rename passkey.",
            );
        }
    };

    const handleRevoke = async () => {
        setError(null);
        try {
            await onRevoke(passkey.id);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to revoke passkey.",
            );
        }
    };

    return (
        <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 space-y-1">
                {isEditing ? (
                    <div className="flex flex-wrap items-center gap-2">
                        <Input
                            type="text"
                            value={draftName}
                            onChange={(e) => setDraftName(e.target.value)}
                            disabled={isRenaming}
                            aria-label="Passkey name"
                            className="w-full max-w-xs"
                        />
                        <Button
                            type="button"
                            size="sm"
                            onClick={handleSaveRename}
                            disabled={isRenaming}
                        >
                            {isRenaming ? "Saving…" : "Save"}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                setDraftName(passkey.name ?? "");
                                setError(null);
                                setIsEditing(false);
                            }}
                            disabled={isRenaming}
                        >
                            Cancel
                        </Button>
                    </div>
                ) : (
                    <p className="truncate text-sm font-medium">
                        {passkey.name?.trim() || "Unnamed passkey"}
                    </p>
                )}

                <p className="text-xs text-muted-foreground">
                    Created {formatTimestamp(passkey.created_at)}
                    {passkey.last_used_at
                        ? ` · Last used ${formatTimestamp(passkey.last_used_at)}`
                        : " · Never used"}
                    {passkey.transports && passkey.transports.length > 0
                        ? ` · ${passkey.transports.join(", ")}`
                        : ""}
                </p>

                {error && <p className="text-xs text-destructive">{error}</p>}
            </div>

            <div className="flex shrink-0 items-center gap-2">
                {!isEditing && (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                            setDraftName(passkey.name ?? "");
                            setError(null);
                            setIsEditing(true);
                        }}
                        disabled={isRenaming || isRevoking}
                    >
                        Rename
                    </Button>
                )}
                <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={handleRevoke}
                    disabled={isRenaming || isRevoking}
                >
                    {isRevoking ? "Revoking…" : "Revoke"}
                </Button>
            </div>
        </div>
    );
}
