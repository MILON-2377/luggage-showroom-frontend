"use client";

import { useState, type MouseEvent } from "react";
import { flyProductToInquiryBasket } from "@/src/feature/public/inquiry/components/presentation/flyToInquiryBasket";
import Link from "next/link";
import { ArrowUpRight, Check, MessageSquarePlus, Plus } from "lucide-react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import { useInquiryBasket } from "@/src/feature/public/inquiry";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

interface ProductInquiryActionsProps {
  productId: string;
  productName: string;
  productCode?: string | null;
  variantId?: string | null;
  variantLabel?: string | null;
  quantity?: number;
}

export default function ProductInquiryActions({
  productId,
  productName,
  productCode = null,
  variantId = null,
  variantLabel = null,
  quantity = 1,
}: ProductInquiryActionsProps) {
  const { t, locale } = useLanguage();
  const isZh = locale === "zh";
  const { isFull, addCatalogProduct } = useInquiryBasket();
  const [justAdded, setJustAdded] = useState(false);

  const params = new URLSearchParams({
    productId,
    productName,
    source: "product_page",
    quantity: String(Math.max(1, Math.floor(quantity))),
  });

  if (productCode) {
    params.set("productCode", productCode);
  }
  if (variantId) {
    params.set("productVariantId", variantId);
  }
  if (variantLabel) {
    params.set("variantLabel", variantLabel);
  }

  const directInquiryHref = `/inquiry?${params.toString()}`;

  function handleAddToBasket(event: MouseEvent<HTMLButtonElement>) {
    const result = addCatalogProduct({
      productId,
      productName,
      productCode,
      productVariantId: variantId,
      variantLabel,
      quantity: Math.max(1, Math.floor(quantity)),
    });

    if (!result.ok) return;

    flyProductToInquiryBasket(event.currentTarget, productId);

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        type="button"
        variant="outline"
        disabled={isFull && !justAdded}
        onClick={handleAddToBasket}
        className="h-auto gap-2 rounded-none border-border px-5 py-[16px] text-xs font-medium text-primary hover:border-accent/50"
      >
        {justAdded ? (
          <>
            <Check className="size-4 text-emerald-500" aria-hidden="true" />
            <span>{isZh ? "已加入询盘单" : "Added to List"}</span>
          </>
        ) : (
          <>
            <Plus className="size-4 text-accent" aria-hidden="true" />
            <span>{isZh ? "加入询盘单" : "Add to Inquiry List"}</span>
          </>
        )}
      </Button>

      <Link
        href={directInquiryHref}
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