"use client";

import { useLanguage } from "@/src/providers";

import type { PublicQuotationItem } from "../../types/quotation.types";
import { formatMoney } from "../../utils/quotation.utils";
import QuotationItemSpecs from "./QuotationItemSpecs";

interface QuotationItemListProps {
  items: PublicQuotationItem[];
  currency: string;
}

export default function QuotationItemList({
  items,
  currency,
}: QuotationItemListProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  return (
    <section className="rounded-3xl border border-border bg-background p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
        <div>
          <h2 className="font-serif text-xl font-normal text-primary sm:text-2xl">
            {isZh ? "报价商品明细" : "Quoted Line Items"}
          </h2>
          <p className="mt-0.5 text-xs text-secondary">
            {isZh
              ? `共 ${items.length} 项产品与定制报价明细`
              : `${items.length} ${items.length === 1 ? "item" : "items"} in this quotation`}
          </p>
        </div>
      </div>

      <div className="divide-y divide-border">
        {items.map((item, index) => {
          const hasDiscount = Number(item.discount_amount) > 0;

          return (
            <article
              key={`${item.product_code ?? item.product_name}-${index}`}
              className="py-5 first:pt-4 last:pb-1"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-secondary">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-sm font-medium text-primary sm:text-base">
                      {item.product_name}
                    </h3>
                    {item.product_code && (
                      <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[10px] text-secondary">
                        {item.product_code}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="mt-1.5 text-xs leading-6 text-secondary">
                      {item.description}
                    </p>
                  )}

                  <QuotationItemSpecs specifications={item.specifications} />
                </div>

                <div className="grid shrink-0 grid-cols-3 gap-4 border-t border-border/60 pt-3 text-left sm:border-t-0 sm:pt-0 sm:text-right">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-secondary">
                      {isZh ? "数量" : "Qty"}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-medium text-primary tabular-nums">
                      {item.quantity}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-secondary">
                      {isZh ? "单价" : "Unit Price"}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-primary tabular-nums">
                      {formatMoney(item.unit_price, currency)}
                    </p>
                    {hasDiscount && (
                      <p className="mt-0.5 font-mono text-[10px] text-emerald-600 tabular-nums dark:text-emerald-400">
                        -{formatMoney(item.discount_amount, currency)}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-secondary">
                      {isZh ? "小计" : "Line Total"}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-primary tabular-nums">
                      {formatMoney(item.total_price, currency)}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}