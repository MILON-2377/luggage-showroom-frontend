import type { QuotationStatus } from "../types/quotation.types";

export function formatMoney(
  amount: string | number | null | undefined,
  currency?: string | null,
): string {
  if (amount === null || amount === undefined || String(amount).trim() === "") {
    return currency ? `${currency} 0.00` : "0.00";
  }

  const numeric = Number(amount);
  const formatted = Number.isFinite(numeric)
    ? numeric.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : String(amount);

  return currency ? `${currency} ${formatted}` : formatted;
}

export function isQuotationExpired(
  status: QuotationStatus,
  validUntil: string | null,
): boolean {
  if (status.toLowerCase() === "expired") return true;
  if (!validUntil) return false;

  const expiryTime = Date.parse(validUntil);
  if (Number.isNaN(expiryTime)) return false;

  return expiryTime < Date.now();
}

export function canRespondToQuotation(
  status: QuotationStatus,
  validUntil: string | null,
): boolean {
  const normalized = status.toLowerCase();
  if (
    normalized === "accepted" ||
    normalized === "rejected" ||
    normalized === "expired" ||
    normalized === "cancelled"
  ) {
    return false;
  }

  return !isQuotationExpired(status, validUntil);
}

export function formatQuotationDate(
  isoDate: string | null | undefined,
  locale: string,
): string | null {
  if (!isoDate) return null;

  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}