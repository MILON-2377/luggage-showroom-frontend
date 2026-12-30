export function formatIsoDate(date: Date): string {
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function getDefaultDateRange(daysBack = 14): {
    date_from: string;
    date_to: string;
} {
    const now = new Date();
    const end = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    );
    const start = new Date(end);
    start.setUTCDate(end.getUTCDate() - Math.max(1, daysBack - 1));

    return {
        date_from: formatIsoDate(start),
        date_to: formatIsoDate(end),
    };
}

export function formatDurationSeconds(totalSeconds: number): string {
    if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return "0s";
    const rounded = Math.round(totalSeconds);
    const minutes = Math.floor(rounded / 60);
    const seconds = rounded % 60;
    if (minutes === 0) return `${seconds}s`;
    const hours = Math.floor(minutes / 60);
    const remMinutes = minutes % 60;
    if (hours === 0) return `${minutes}m ${seconds}s`;
    return `${hours}h ${remMinutes}m`;
}

export function formatPercent(value: number): string {
    if (!Number.isFinite(value)) return "0.0%";
    return `${value.toFixed(1)}%`;
}

export function calculateDeltaPercent(
    current: number,
    previous: number,
): number | null {
    if (previous === 0) {
        return current === 0 ? 0 : null;
    }
    return ((current - previous) / previous) * 100;
}