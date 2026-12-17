"use client";

import { Badge } from "@/src/components/ui/badge";

interface QuotationItemSpecsProps {
  specifications: Record<string, unknown> | null;
}

function formatSpecValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default function QuotationItemSpecs({
  specifications,
}: QuotationItemSpecsProps) {
  if (!specifications) return null;

  const entries = Object.entries(specifications).filter(
    ([, v]) => v !== null && v !== undefined && String(v).trim() !== "",
  );

  if (entries.length === 0) return null;

  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {entries.map(([key, value]) => (
        <Badge
          key={key}
          variant="outline"
          className="rounded-lg border-border/80 bg-surface px-2 py-0.5 text-[10px] font-normal text-secondary"
        >
          <span className="font-medium text-primary">{key}:</span>
          <span className="ml-1">{formatSpecValue(value)}</span>
        </Badge>
      ))}
    </div>
  );
}