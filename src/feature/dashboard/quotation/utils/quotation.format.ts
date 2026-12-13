// src/feature/dashboard/quotation/utils/quotation.format.ts
export function formatShortDate(iso: string | null): string {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export function formatDateTime(iso: string | null): string {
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

export function formatMoney(
    amount: string | number | null,
    currency: string | null,
): string {
    if (amount === null || amount === undefined) return "—";
    const num = typeof amount === "number" ? amount : Number(amount);
    if (Number.isNaN(num)) {
        return currency ? `${currency} ${amount}` : String(amount);
    }
    const formatted = num.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    return currency ? `${currency} ${formatted}` : formatted;
}