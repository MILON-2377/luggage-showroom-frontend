"use client";

import { Badge } from "@/src/components/ui/badge";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import type { QuotationStatus } from "../../types/quotation.types";
import { isQuotationExpired } from "../../utils/quotation.utils";

interface QuotationStatusBadgeProps {
  status: QuotationStatus;
  validUntil: string | null;
  className?: string;
}

const STATUS_STYLES: Record<string, string> = {
  accepted:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  rejected:
    "border-destructive/30 bg-destructive/10 text-destructive",
  expired:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  sent: "border-accent/30 bg-accent/10 text-accent",
  viewed: "border-accent/30 bg-accent/10 text-accent",
};

export default function QuotationStatusBadge({
  status,
  validUntil,
  className,
}: QuotationStatusBadgeProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const expired = isQuotationExpired(status, validUntil);
  const effectiveKey = expired ? "expired" : status.toLowerCase();

  const labels: Record<string, string> = {
    accepted: isZh ? "已确认接受" : "Accepted",
    rejected: isZh ? "已拒绝" : "Rejected",
    expired: isZh ? "已过期" : "Expired",
    sent: isZh ? "待确认" : "Awaiting Response",
    viewed: isZh ? "待确认" : "Awaiting Response",
    draft: isZh ? "草稿" : "Draft",
  };

  const label = labels[effectiveKey] ?? status;

  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-3 py-1 text-[11px] font-medium",
        STATUS_STYLES[effectiveKey] ?? "border-border text-secondary",
        className,
      )}
    >
      {label}
    </Badge>
  );
}