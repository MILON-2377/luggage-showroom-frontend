"use client";

import Link from "next/link";
import { ArrowUpRight, MessageSquarePlus } from "lucide-react";

import { buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

interface ProductInquiryActionsProps {
  productId: string;
  productName: string;
  variantId?: string | null;
  variantLabel?: string | null;
}

export default function ProductInquiryActions({
  productId,
  productName,
  variantId = null,
  variantLabel = null,
}: ProductInquiryActionsProps) {
  const { t, locale } = useLanguage();
  const isZh = locale === "zh";

  const params = new URLSearchParams({
    productId,
    productName: variantLabel ? `${productName} (${variantLabel})` : productName,
    source: "product_page",
  });

  if (variantId) {
    params.set("productVariantId", variantId);
  }

  const href = `/contact-us?${params.toString()}#general-enquiry`;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href={href}
        className={cn(
          buttonVariants({ variant: "default" }),
          "h-auto flex-1 justify-between gap-6 rounded-none border border-primary bg-primary px-6 py-[16px] text-xs font-medium text-background hover:bg-primary/90",
        )}
      >
        <span className="inline-flex items-center gap-2">
          <MessageSquarePlus className="size-4" aria-hidden="true" />
          {t.productPage.inquire || (isZh ? "立即询盘" : "Request Quote")}
        </span>
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}