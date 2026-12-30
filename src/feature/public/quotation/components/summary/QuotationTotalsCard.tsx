"use client";

import { useLanguage } from "@/src/providers";

import type { PublicQuotationVersion } from "../../types/quotation.types";
import { formatMoney } from "../../utils/quotation.utils";

interface QuotationTotalsCardProps {
  version: PublicQuotationVersion;
}

export default function QuotationTotalsCard({
  version,
}: QuotationTotalsCardProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const hasDiscount = Number(version.discount_amount) > 0;
  const hasShipping = Number(version.shipping_cost) > 0;
  const hasTax = Number(version.tax_amount) > 0;

  return (
    <section className="rounded-3xl border border-border bg-background p-5 sm:p-6">
      <h2 className="font-serif text-xl font-normal text-primary">
        {isZh ? "费用汇总" : "Financial Summary"}
      </h2>

      <dl className="mt-4 space-y-3 text-xs">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-secondary">{isZh ? "商品小计" : "Subtotal"}</dt>
          <dd className="font-mono text-primary tabular-nums">
            {formatMoney(version.subtotal, version.currency)}
          </dd>
        </div>

        {hasDiscount && (
          <div className="flex items-center justify-between gap-4">
            <dt className="text-secondary">{isZh ? "整单折扣" : "Discount"}</dt>
            <dd className="font-mono text-emerald-600 tabular-nums dark:text-emerald-400">
              -{formatMoney(version.discount_amount, version.currency)}
            </dd>
          </div>
        )}

        {hasShipping && (
          <div className="flex items-center justify-between gap-4">
            <dt className="text-secondary">
              {isZh ? "预估运费" : "Shipping & Freight"}
            </dt>
            <dd className="font-mono text-primary tabular-nums">
              {formatMoney(version.shipping_cost, version.currency)}
            </dd>
          </div>
        )}

        {hasTax && (
          <div className="flex items-center justify-between gap-4">
            <dt className="text-secondary">{isZh ? "税费" : "Tax"}</dt>
            <dd className="font-mono text-primary tabular-nums">
              {formatMoney(version.tax_amount, version.currency)}
            </dd>
          </div>
        )}

        <div className="border-t border-border pt-3.5">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-sm font-medium text-primary">
              {isZh ? "报价总计" : "Total Amount"}
            </dt>
            <dd className="font-mono text-lg font-semibold text-primary tabular-nums">
              {formatMoney(version.total_amount, version.currency)}
            </dd>
          </div>
        </div>
      </dl>
    </section>
  );
}