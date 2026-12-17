"use client";

import { CreditCard, FileSpreadsheet, Truck } from "lucide-react";

import { useLanguage } from "@/src/providers";

import type { PublicQuotationVersion } from "../../types/quotation.types";

interface QuotationTermsCardProps {
  version: PublicQuotationVersion;
}

export default function QuotationTermsCard({
  version,
}: QuotationTermsCardProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const hasAnyTerms =
    Boolean(version.payment_terms) ||
    Boolean(version.delivery_terms) ||
    Boolean(version.notes);

  if (!hasAnyTerms) return null;

  return (
    <section className="rounded-3xl border border-border bg-background p-5 sm:p-6">
      <h2 className="font-serif text-xl font-normal text-primary">
        {isZh ? "贸易与交付条款" : "Commercial Terms & Notes"}
      </h2>

      <div className="mt-4 space-y-4 text-xs">
        {version.payment_terms && (
          <div className="flex items-start gap-3">
            <CreditCard
              className="mt-0.5 size-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium text-primary">
                {isZh ? "付款条款" : "Payment Terms"}
              </p>
              <p className="mt-0.5 leading-6 text-secondary whitespace-pre-line">
                {version.payment_terms}
              </p>
            </div>
          </div>
        )}

        {version.delivery_terms && (
          <div className="flex items-start gap-3">
            <Truck
              className="mt-0.5 size-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium text-primary">
                {isZh ? "交货条款" : "Delivery Terms"}
              </p>
              <p className="mt-0.5 leading-6 text-secondary whitespace-pre-line">
                {version.delivery_terms}
              </p>
            </div>
          </div>
        )}

        {version.notes && (
          <div className="flex items-start gap-3">
            <FileSpreadsheet
              className="mt-0.5 size-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium text-primary">
                {isZh ? "补充说明" : "Additional Notes"}
              </p>
              <p className="mt-0.5 leading-6 text-secondary whitespace-pre-line">
                {version.notes}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}