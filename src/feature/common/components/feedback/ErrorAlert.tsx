"use client";

type BackendErrorEnvelope = {
    error?: {
        code?: string;
        message?: string;
    };
    message?: string;
};

export function extractErrorMessage(
    err: unknown,
    fallback = "Something went wrong.",
): string {
    if (!err) return fallback;

    if (typeof err === "object") {
        const record = err as BackendErrorEnvelope & {
            payload?: BackendErrorEnvelope;
            data?: BackendErrorEnvelope;
        };

        const nestedMessage =
            record.error?.message ??
            record.payload?.error?.message ??
            record.data?.error?.message ??
            record.message;

        if (typeof nestedMessage === "string" && nestedMessage.trim()) {
            return nestedMessage;
        }
    }

    if (err instanceof Error && err.message.trim()) {
        return err.message;
    }

    return fallback;
}

type ErrorAlertProps = {
    error: unknown;
    fallback?: string;
    onDismiss?: () => void;
    onRetry?: () => void;
    className?: string;
};

export function ErrorAlert({
    error,
    fallback = "Something went wrong.",
    onDismiss,
    onRetry,
    className = "",
}: ErrorAlertProps) {
    if (!error) return null;

    const message = extractErrorMessage(error, fallback);

    return (
        <div
            role="alert"
            className={`flex items-start justify-between gap-3 rounded-lg border border-destructive/40 bg-destructive/5 px-3.5 py-2.5 text-xs text-destructive ${className}`}
        >
            <p className="leading-5">{message}</p>

            {(onRetry || onDismiss) && (
                <div className="flex shrink-0 items-center gap-2">
                    {onRetry && (
                        <button
                            type="button"
                            onClick={onRetry}
                            className="rounded border border-destructive/40 px-2 py-0.5 font-medium hover:bg-destructive/10"
                        >
                            Retry
                        </button>
                    )}
                    {onDismiss && (
                        <button
                            type="button"
                            onClick={onDismiss}
                            aria-label="Dismiss error"
                            className="rounded px-1.5 py-0.5 font-medium hover:bg-destructive/10"
                        >
                            Dismiss
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}