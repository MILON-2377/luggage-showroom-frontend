"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Plus, ShoppingBag } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import { flyProductToInquiryBasket } from "../presentation/flyToInquiryBasket";
import { useInquiryBasket } from "../../hooks/useInquiryBasket";

export interface AddToInquiryButtonProps {
  productId: string;
  productName: string;
  productCode?: string | null;
  productVariantId?: string | null;
  variantLabel?: string | null;
  quantity?: number;
  currency?: string;
  redirectToInquiry?: boolean;
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}

export default function AddToInquiryButton({
  productId,
  productName,
  productCode = null,
  productVariantId = null,
  variantLabel = null,
  quantity = 1,
  currency = "",
  redirectToInquiry = false,
  variant = "outline",
  size = "sm",
  className,
}: AddToInquiryButtonProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const { isFull, addCatalogProduct } = useInquiryBasket();
  const [justAdded, setJustAdded] = useState(false);

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();

    const result = addCatalogProduct({
      productId,
      productName,
      productCode,
      productVariantId,
      variantLabel,
      quantity,
      currency,
    });

    if (!result.ok) return;

    if (redirectToInquiry) {
      router.push("/inquiry?source=product_page");
      return;
    }

    flyProductToInquiryBasket(e.currentTarget, productId);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      disabled={isFull && !justAdded}
      onClick={handleClick}
      className={cn("gap-1.5 rounded-xl text-xs", className)}
    >
      {justAdded ? (
        <>
          <Check className="size-3.5 text-emerald-500" aria-hidden="true" />
          <span>{isZh ? "已加入询盘" : "Added to Inquiry"}</span>
        </>
      ) : redirectToInquiry ? (
        <>
          <ShoppingBag className="size-3.5" aria-hidden="true" />
          <span>{isZh ? "立即询价" : "Inquire Now"}</span>
        </>
      ) : (
        <>
          <Plus className="size-3.5" aria-hidden="true" />
          <span>{isZh ? "加入询盘单" : "Add to Inquiry"}</span>
        </>
      )}
    </Button>
  );
}