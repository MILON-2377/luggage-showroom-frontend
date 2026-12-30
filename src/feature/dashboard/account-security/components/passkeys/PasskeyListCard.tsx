"use client";

import { useState } from "react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/src/components/ui/card";

import {
    usePasskeysQuery,
    useRenamePasskeyMutation,
    useRevokePasskeyMutation,
} from "../../hooks/usePasskeys";
import { PasskeyItemRow } from "./PasskeyItemRow";

export function PasskeyListCard() {
    const [activeRenameId, setActiveRenameId] = useState<string | null>(null);
    const [activeRevokeId, setActiveRevokeId] = useState<string | null>(null);

    const passkeysQuery = usePasskeysQuery();
    const renameMutation = useRenamePasskeyMutation();
    const revokeMutation = useRevokePasskeyMutation();

    const handleRename = async (credentialId: string, name: string) => {
        setActiveRenameId(credentialId);
        try {
            await renameMutation.mutateAsync({
                credentialId,
                payload: { name },
            });
        } finally {
            setActiveRenameId(null);
        }
    };

    const handleRevoke = async (credentialId: string) => {
        setActiveRevokeId(credentialId);
        try {
            await revokeMutation.mutateAsync(credentialId);
        } finally {
            setActiveRevokeId(null);
        }
    };

    const items = passkeysQuery.data?.items ?? [];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Passkeys</CardTitle>
                <CardDescription>
                    Manage passkeys registered for your admin account.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {passkeysQuery.isLoading ? (
                    <p className="text-sm text-muted-foreground">
                        Loading passkeys…
                    </p>
                ) : passkeysQuery.isError ? (
                    <p className="text-sm text-destructive">
                        {passkeysQuery.error instanceof Error
                            ? passkeysQuery.error.message
                            : "Failed to load passkeys."}
                    </p>
                ) : items.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        No passkeys registered yet.
                    </p>
                ) : (
                    <div className="space-y-3">
                        {items.map((passkey) => (
                            <PasskeyItemRow
                                key={passkey.id}
                                passkey={passkey}
                                isRenaming={
                                    renameMutation.isPending &&
                                    activeRenameId === passkey.id
                                }
                                isRevoking={
                                    revokeMutation.isPending &&
                                    activeRevokeId === passkey.id
                                }
                                onRename={handleRename}
                                onRevoke={handleRevoke}
                            />
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}