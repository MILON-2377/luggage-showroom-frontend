"use client";

import InquiryProductPhoto from "./InquiryProductPhoto";
import { Trash2 } from "lucide-react";

import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useLanguage } from "@/src/providers";

import type { InquiryBasketItem } from "../../types/inquiry.types";
import InquiryItemSpecEditor from "./InquiryItemsSpecEditor";

interface InquiryItemRowProps {
  item: InquiryBasketItem;
  index: number;
  fieldErrors: Record<string, string>;
  onUpdate: (
    basketItemId: string,
    patch: Partial<
      Pick<
        InquiryBasketItem,
        | "productName"
        | "quantity"
        | "targetPrice"
        | "currency"
        | "specifications"
      >
    >,
  ) => void;
  onRemove: (basketItemId: string) => void;
}

export default function InquiryItemRow({
  item,
  index,
  fieldErrors,
  onUpdate,
  onRemove,
}: InquiryItemRowProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const nameError = fieldErrors[`items.${index}.product_name`];
  const qtyError = fieldErrors[`items.${index}.quantity`];
  const priceError = fieldErrors[`items.${index}.target_price`];
  const currencyError = fieldErrors[`items.${index}.currency`];
  const specsError = fieldErrors[`items.${index}.specifications`];

  return (
    <article id={`inquiry-item-${item.basketItemId}`} className="group overflow-hidden rounded-t-[180px] rounded-b-[22px] border border-[#d0b99a] bg-[#fffcf6] shadow-[0_16px_30px_-18px_#68442566,inset_0_1px_0_#fff] transition duration-300 hover:-translate-y-1 hover:border-[#9b713b] hover:shadow-[0_22px_40px_-18px_#68442588] motion-reduce:transform-none">
      <InquiryProductPhoto productId={item.productId} productName={item.productName} isCustom={item.isCustom} />
      <div className="space-y-5 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-secondary tabular-nums">
              #{index + 1}
            </span>

            {item.isCustom ? (
              <Badge variant="outline" className="rounded-full text-[10px]">
                {isZh ? "自定义产品" : "Custom Item"}
              </Badge>
            ) : (
              <Badge variant="secondary" className="rounded-full text-[10px]">
                {item.productCode || (isZh ? "目录产品" : "Catalog Item")}
              </Badge>
            )}

            {item.variantLabel && (
              <span className="text-xs text-accent">{item.variantLabel}</span>
            )}
          </div>

          {item.isCustom ? (
            <div>
              <Label
                htmlFor={`item-name-${item.basketItemId}`}
                className="sr-only"
              >
                {isZh ? "产品名称" : "Product Name"}
              </Label>
              <Input
                id={`item-name-${item.basketItemId}`}
                type="text"
                value={item.productName}
                onChange={(e) =>
                  onUpdate(item.basketItemId, { productName: e.target.value })
                }
                placeholder={isZh ? "输入自定义产品名称" : "Enter product name"}
                className="h-9 rounded-lg text-sm font-medium"
              />
              {nameError && (
                <p className="mt-1 text-xs text-destructive">{nameError}</p>
              )}
            </div>
          ) : (
            <h3 className="font-serif text-2xl font-normal leading-tight text-primary">
              {item.productName}
            </h3>
          )}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => onRemove(item.basketItemId)}
          aria-label={
            isZh ? `移除 ${item.productName}` : `Remove ${item.productName}`
          }
          className="size-8 shrink-0 rounded-lg text-secondary hover:text-destructive"
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="space-y-1.5">
          <Label
            htmlFor={`item-qty-${item.basketItemId}`}
            className="flex min-h-8 items-end text-[11px] leading-4 text-secondary"
          >
            {isZh ? "采购数量 *" : "Quantity *"}
          </Label>
          <Input
            id={`item-qty-${item.basketItemId}`}
            type="number"
            min={1}
            max={1_000_000}
            step={1}
            value={item.quantity}
            onChange={(e) => {
              const parsed = parseInt(e.target.value, 10);
              onUpdate(item.basketItemId, {
                quantity: Number.isFinite(parsed) && parsed >= 1 ? parsed : 1,
              });
            }}
            className="h-9 rounded-lg font-mono text-xs tabular-nums"
          />
          {qtyError && (
            <p className="text-[11px] text-destructive">{qtyError}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor={`item-price-${item.basketItemId}`}
            className="flex min-h-8 items-end text-[11px] leading-4 text-secondary"
          >
            {isZh ? "目标单价（可选）" : "Target Price (Optional)"}
          </Label>
          <Input
            id={`item-price-${item.basketItemId}`}
            type="text"
            inputMode="decimal"
            value={item.targetPrice}
            onChange={(e) =>
              onUpdate(item.basketItemId, { targetPrice: e.target.value })
            }
            placeholder="0.00"
            className="h-9 rounded-lg font-mono text-xs tabular-nums"
          />
          {priceError && (
            <p className="text-[11px] text-destructive">{priceError}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor={`item-currency-${item.basketItemId}`}
            className="flex min-h-8 items-end text-[11px] leading-4 text-secondary"
          >
            {isZh ? "币种（如 USD）" : "Currency (e.g. USD)"}
          </Label>
          <Input
            id={`item-currency-${item.basketItemId}`}
            type="text"
            maxLength={3}
            value={item.currency}
            onChange={(e) =>
              onUpdate(item.basketItemId, {
                currency: e.target.value.toUpperCase(),
              })
            }
            placeholder="USD"
            className="h-9 rounded-lg font-mono text-xs uppercase"
          />
          {currencyError && (
            <p className="text-[11px] text-destructive">{currencyError}</p>
          )}
        </div>
      </div>

      <details className="rounded-xl border border-[#d8c0a3]/70 bg-[#f2e5d4]/55 open:pb-3">
      <summary className="cursor-pointer px-3 py-3 font-serif text-base text-[#5c241f]">{isZh ? "定制规格" : "Specifications"}</summary>
      <div className="px-3">
      <InquiryItemSpecEditor
        specifications={item.specifications}
        onChange={(nextSpecs) =>
          onUpdate(item.basketItemId, { specifications: nextSpecs })
        }
      />

      </div></details>
      {specsError && (
        <p className="text-[11px] text-destructive">{specsError}</p>
      )}
      </div>
    </article>
  );
}
