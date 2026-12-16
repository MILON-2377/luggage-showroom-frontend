"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, PackageOpen, Plus, Trash2, X } from "lucide-react";

import { Badge } from "@/src/components/ui/badge";
import { Button, buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import { useInquiryBasket } from "../../hooks/useInquiryBasket";
import InquiryBasketProductImage from "./InquiryBasketProductImage";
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
      className="fixed inset-y-0 left-0 right-auto m-0 hidden h-dvh max-h-dvh w-[min(96vw,550px)] max-w-none flex-col overflow-hidden border-y-0 border-l-0 border-r-4 border-double border-[#b89260] bg-[linear-gradient(125deg,#fffaf1,#f5eadd_70%,#fff8ed)] p-4 text-[#351c17] shadow-[15px_0_70px_#36111b44] open:flex backdrop:bg-[#321015]/50 backdrop:backdrop-blur-md [--primary:#351c17] [--secondary:#806e60] [--accent:#9b713b] [--border:#dac6ad] [--surface:#fffaf2] [--background:#f7efe3] [--foreground:#351c17] sm:p-6"
    >
      <div className="relative shrink-0 border-b border-[#ccb08a]/60 pb-5">
        <p className="mb-3 pr-12 text-[9px] font-medium tracking-[0.24em] text-[#7a1325]">{isZh ? "您的精选系列" : "YOUR SELECTED COLLECTION"}</p>
        <div className="flex items-center gap-3 pr-10">
          <h2 className="font-serif text-3xl font-normal text-[#4c211b] sm:text-4xl">
            {isZh ? "询盘清单" : "Inquiry Basket"}
          </h2>
          <Badge variant="secondary" className="rounded-full bg-[#751327] px-3 py-1 font-mono text-sm text-[#fff1dc]">
            {items.length}
          </Badge>
        </div>

        <p className="mt-3 font-serif text-sm italic text-[#806452]">{isZh ? "为您的品牌，精选下一季系列。" : "Your selection. Your next collection."}</p>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onClose}
          aria-label={isZh ? "关闭询盘清单" : "Close inquiry basket"}
          className="absolute right-0 top-0 rounded-full border-[#bf965f] bg-[linear-gradient(#fff8e9,#e9cfaa)] text-[#6e1d29] shadow-[0_3px_8px_#8a603133,inset_0_1px_0_#fff] transition hover:rotate-90 hover:bg-[#fff7e8] motion-reduce:transform-none"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="my-5 min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-[#c8aa82] bg-[#fffcf7]/65 p-6 text-center">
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
            <article
              key={item.basketItemId}
              className="group relative flex items-center gap-3 rounded-[18px] border border-[#d1b592] bg-[#fffdf7]/85 p-3 shadow-[0_5px_12px_-7px_#79532e66,inset_0_1px_0_#fff] transition duration-300 hover:-translate-y-0.5 hover:border-[#7a1325] hover:shadow-[0_10px_18px_-8px_#79532e77] motion-reduce:transform-none sm:gap-4"
            >
              <InquiryBasketProductImage productId={item.isCustom ? null : item.productId} name={item.productName} />
              <div className="min-w-0 flex-1 pr-6">
                <h3 className="break-words font-serif text-lg leading-tight text-[#3d211b] sm:text-xl">{item.productName}</h3>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] tracking-wide text-[#946b3d]">
                  {item.productCode && <span>{item.productCode}</span>}
                  {item.isCustom && <Badge variant="outline" className="rounded-full border-[#b48c59]/50 text-[9px] text-[#7a1325]">{isZh ? "自定义" : "Custom"}</Badge>}
                </div>
                {item.variantLabel && <p className="mt-1 break-words text-[11px] text-[#806e60]">{item.variantLabel}</p>}
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#dbc5a7]/70 pt-2.5 text-[11px] text-[#765b45]">
                  <span>{isZh ? "数量" : "Qty"} <strong className="font-medium text-[#671022] tabular-nums">{item.quantity.toLocaleString()}</strong></span>
                  {item.targetPrice && <span>{isZh ? "目标价" : "Target"} <strong className="font-medium text-[#671022] tabular-nums">{item.currency || "USD"} {item.targetPrice}</strong></span>}
                </div>
                <Link href={`/inquiry#inquiry-item-${encodeURIComponent(item.basketItemId)}`} onClick={onClose} className="mt-2 inline-flex min-h-7 items-center gap-1 text-[10px] font-medium text-[#7a1325] underline decoration-[#b99569]/50 underline-offset-4 hover:decoration-[#7a1325]">
                  {isZh ? "查看与编辑" : "View & edit details"}<ArrowUpRight className="size-3" aria-hidden="true" />
                </Link>
              </div>
              <Button type="button" variant="ghost" size="icon" onClick={() => removeItem(item.basketItemId)} aria-label={isZh ? `移除 ${item.productName}` : `Remove ${item.productName}`} className="absolute right-2 top-2 size-8 rounded-full text-[#896d54] hover:bg-[#7a1325]/10 hover:text-[#7a1325]">
                <Trash2 className="size-3.5" aria-hidden="true" />
              </Button>
            </article>
          ))
        )}
      </div>

      {items.length > 0 && <Link href="/product" onClick={onClose} className="mb-4 inline-flex min-h-9 w-fit shrink-0 items-center gap-2 rounded-full border border-[#c6a575] px-4 text-xs text-[#7a1325] transition hover:border-[#7a1325] hover:bg-[#fffaf0]"><Plus className="size-3.5" aria-hidden="true" />{isZh ? "继续浏览产品" : "Continue exploring"}</Link>}
      <div className="shrink-0"><InquiryBasketSummary showCheckoutLink onCheckoutClick={onClose} /></div>
    </dialog>
  );
}