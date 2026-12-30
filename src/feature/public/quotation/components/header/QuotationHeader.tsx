"use client";

import { CalendarClock, Download, FileText, Loader2 } from "lucide-react";

import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

import type { PublicQuotation } from "../../types/quotation.types";
import { formatQuotationDate } from "../../utils/quotation.utils";
import QuotationStatusBadge from "./QuotationStatusBadge";

interface QuotationHeaderProps {
  quotation: PublicQuotation;
  isDownloadingPdf: boolean;
  pdfError: string | null;
  onDownloadPdf: () => void;
}

export default function QuotationHeader({
  quotation,
  isDownloadingPdf,
  pdfError,
  onDownloadPdf,
}: QuotationHeaderProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const formattedExpiry = formatQuotationDate(quotation.valid_until, locale);

  return (
    <header className="border-b border-border pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge
            variant="outline"
            className="gap-1.5 rounded-full border-border px-3 py-1 font-mono text-[11px] text-secondary"
          >
            <FileText className="size-3.5 text-accent" aria-hidden="true" />
            <span>
              {isZh
                ? `版本 V${quotation.current_version.version_number}`
                : `Version V${quotation.current_version.version_number}`}
            </span>
          </Badge>

          <QuotationStatusBadge
            status={quotation.status}
            validUntil={quotation.valid_until}
          />
        </div>

        <div className="flex flex-col items-end gap-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isDownloadingPdf}
            onClick={onDownloadPdf}
            className="gap-2 rounded-xl text-xs"
          >
            {isDownloadingPdf ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="size-3.5 text-accent" aria-hidden="true" />
            )}
            <span>{isZh ? "下载 PDF 报价单" : "Download PDF"}</span>
          </Button>

          {pdfError && (
            <p className="text-[11px] text-destructive" role="alert">
              {pdfError}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-secondary">
            {isZh ? "正式商业报价单" : "Official Commercial Quotation"}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-normal tracking-tight text-primary sm:text-4xl">
            {quotation.quotation_number}
          </h1>
        </div>

        {formattedExpiry && (
          <div className="inline-flex items-center gap-1.5 text-xs text-secondary">
            <CalendarClock
              className="size-3.5 text-accent"
              aria-hidden="true"
            />
            <span>
              {isZh
                ? `报价有效期至 ${formattedExpiry}`
                : `Valid until ${formattedExpiry}`}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}