"use client";

import Link from "next/link";
import { PackagePlus } from "lucide-react";

import { buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import { useInquiryBasket } from "../../hooks/useInquiryBasket";
import InquiryItemRow from "./InquiryItemRow";

interface InquiryItemListProps {
  fieldErrors: Record<string, string>;
}

export default function InquiryItemList({ fieldErrors }: InquiryItemListProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const { items, updateItem, removeItem } = useInquiryBasket();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[30px] border border-dashed border-[#c8aa82] bg-white/40 px-6 py-16 text-center">
        <PackagePlus
          className="size-8 text-secondary"
          strokeWidth={1.4}
          aria-hidden="true"
        />
        <p className="mt-3 text-sm font-medium text-primary">
          {isZh ? "尚未添加任何询盘商品" : "No inquiry items selected yet"}
        </p>
        <p className="mt-1 max-w-md text-xs leading-5 text-secondary">
          {isZh
            ? "您可以从产品目录中添加多个款式，在下方添加自定义商品，或直接提交常规询盘留言。"
            : "Browse the product catalog to add multiple styles, add a custom unlisted item below, or send a general inquiry directly."}
        </p>
        <Link
          href="/product"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "mt-4 rounded-xl px-4 text-xs",
          )}
        >
          {isZh ? "浏览产品目录" : "Browse Product Catalog"}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <InquiryItemRow
          key={item.basketItemId}
          item={item}
          index={index}
          fieldErrors={fieldErrors}
          onUpdate={updateItem}
          onRemove={removeItem}
        />
      ))}
    </div>
  );
}