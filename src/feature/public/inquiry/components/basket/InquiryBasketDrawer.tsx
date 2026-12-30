"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PackageOpen, Trash2, X } from "lucide-react";

import { Badge } from "@/src/components/ui/badge";
import { Button, buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import { useInquiryBasket } from "../../hooks/useInquiryBasket";
import InquiryBasketSummary from "./InquiryBasketSummary";

interface InquiryBasketDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function InquiryBasketDrawer({
  open,
  onClose,
}: InquiryBasketDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const { items, removeItem } = useInquiryBasket();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }

    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={isZh ? "询盘清单抽屉" : "Inquiry basket drawer"}
      className="fixed inset-y-0 left-0 right-auto m-0 hidden h-dvh max-h-dvh w-[min(92vw,420px)] max-w-none flex-col border-r border-accent/25 bg-background p-5 text-foreground open:flex backdrop:bg-black/55 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <h2 className="font-serif text-2xl font-normal text-primary">
            {isZh ? "询盘清单" : "Inquiry Basket"}
          </h2>
          <Badge variant="secondary" className="rounded-full font-mono text-xs">
            {items.length}
          </Badge>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onClose}
          aria-label={isZh ? "关闭询盘清单" : "Close inquiry basket"}
          className="rounded-xl"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/50 p-6 text-center">
            <PackageOpen
              className="size-8 text-secondary"
              strokeWidth={1.4}
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-medium text-primary">
              {isZh ? "询盘清单为空" : "Your inquiry list is empty"}
            </p>
            <p className="mt-1 text-xs leading-5 text-secondary">
              {isZh
                ? "浏览目录添加产品，或前往询盘页添加自定义需求。"
                : "Browse products to add items or open the inquiry form to add custom items."}
            </p>
            <Link
              href="/inquiry"
              onClick={onClose}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "mt-4 rounded-xl px-4 text-xs",
              )}
            >
              {isZh ? "打开询盘页面" : "Open Inquiry Page"}
            </Link>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.basketItemId}
              className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface p-3.5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-xs font-medium text-primary">
                    {item.productName}
                  </p>
                  {item.isCustom && (
                    <Badge
                      variant="outline"
                      className="shrink-0 rounded-full text-[10px]"
                    >
                      {isZh ? "自定义" : "Custom"}
                    </Badge>
                  )}
                </div>

                {item.variantLabel && (
                  <p className="mt-0.5 truncate text-[11px] text-secondary">
                    {item.variantLabel}
                  </p>
                )}

                <p className="mt-1.5 font-mono text-[11px] text-accent tabular-nums">
                  {isZh ? "数量" : "Qty"}: {item.quantity.toLocaleString()}
                  {item.targetPrice
                    ? ` · ${item.currency || "USD"} ${item.targetPrice}`
                    : ""}
                </p>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeItem(item.basketItemId)}
                aria-label={
                  isZh ? `移除 ${item.productName}` : `Remove ${item.productName}`
                }
                className="size-8 shrink-0 rounded-lg text-secondary hover:text-destructive"
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
          ))
        )}
      </div>

      <InquiryBasketSummary showCheckoutLink onCheckoutClick={onClose} />
    </dialog>
  );
}