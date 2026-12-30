export function formatInquiryDateTime(iso: string): string {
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

export function formatInquiryTargetPrice(
    price: string | number | null,
    currency: string | null,
): string {
    if (price === null || price === undefined || price === "") return "—";
    const numeric = Number(price);
    const formatted = Number.isFinite(numeric)
        ? numeric.toFixed(2)
        : String(price);
    return currency ? `${currency} ${formatted}` : formatted;
}