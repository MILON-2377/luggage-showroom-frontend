"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/src/components/ui/button";

type CatalogErrorVariant = "panel" | "banner";

type CatalogErrorStateProps = {
    error?: unknown;
    fallbackMessage?: string;
    variant?: CatalogErrorVariant;
    onRetry?: () => void;
    isRetrying?: boolean;
    onBack?: () => void;
    backLabel?: string;
    className?: string;
};

function resolveErrorMessage(error: unknown, fallbackMessage: string): string {
    if (error instanceof Error && error.message.trim()) {
        return error.message.trim();
    }
    if (typeof error === "string" && error.trim()) {
        return error.trim();
    }
    return fallbackMessage;
}

export function CatalogErrorState({
    error,
    fallbackMessage = "Something went wrong while loading catalog data.",
    variant = "panel",
    onRetry,
    isRetrying = false,
    onBack,
    backLabel = "Back",
    className = "",
}: CatalogErrorStateProps) {
    const message = resolveErrorMessage(error, fallbackMessage);

    if (variant === "banner") {
        return (
            <div
                role="alert"
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e2c387]/40 bg-[#5b2733]/35 px-4 py-3 text-xs text-[#ffe8c2] ${className}`}
            >
                <div className="flex min-w-0 items-center gap-2.5">
                    <AlertTriangle
                        className="size-4 shrink-0 text-[#e2c387]"
                        aria-hidden="true"
                    />
                    <p className="min-w-0 break-words">{message}</p>
                </div>

                {onRetry && (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isRetrying}
                        onClick={onRetry}
                    >
                        <RotateCcw className="mr-1.5 size-3.5" aria-hidden="true" />
                        {isRetrying ? "Retrying..." : "Retry"}
                    </Button>
                )}
            </div>
        );
    }

    return (
        <div
            role="alert"
            className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e2c387]/35 bg-[var(--surface)] p-5 ${className}`}
        >
            <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#e2c387]/30 bg-[#5b2733]/40 text-[#e2c387]">
                    <AlertTriangle className="size-4" aria-hidden="true" />
                </div>

                <div className="min-w-0 space-y-1">
                    <p className="text-xs font-semibold text-[#fff0d8]">
                        Catalog Error
                    </p>
                    <p className="break-words text-xs text-[var(--muted-foreground)]">
                        {message}
                    </p>
                </div>
            </div>

            {(onRetry || onBack) && (
                <div className="flex shrink-0 items-center gap-2">
                    {onRetry && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isRetrying}
                            onClick={onRetry}
                        >
                            <RotateCcw className="mr-1.5 size-3.5" aria-hidden="true" />
                            {isRetrying ? "Retrying..." : "Retry"}
                        </Button>
                    )}

                    {onBack && (
                        <Button type="button" variant="ghost" size="sm" onClick={onBack}>
                            {backLabel}
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}