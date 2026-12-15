"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { Badge } from "@/src/components/ui/badge";
import { buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import { useInquiryBasket } from "../../hooks/useInquiryBasket";

interface InquiryBasketTriggerProps {
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function InquiryBasketTrigger({
  href = "/inquiry",
  onClick,
  className,
}: InquiryBasketTriggerProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const { totalCount } = useInquiryBasket();

  const content = (
    <>
      <ShoppingBag data-inquiry-basket-icon="true" className="size-4 text-accent" aria-hidden="true" />
      <span>{isZh ? "询盘清单" : "Inquiry List"}</span>
      <Badge
        variant="secondary"
        className="ml-0.5 rounded-full bg-[#751327] px-2 py-0.5 font-mono text-[11px] text-[#fff1dc] tabular-nums"
      >
        {totalCount}
      </Badge>
    </>
  );

  const triggerClassName = cn(
    buttonVariants({ variant: "outline", size: "sm" }),
    "h-11 gap-2 rounded-full border-[#c6a575]/70 bg-[#fffcf6]/90 px-4 text-xs text-[#6e1d29] shadow-[0_3px_8px_#9e794218] transition hover:border-[#9b713b] hover:bg-[#fffaf0]",
    className,
  );

  if (onClick) {
    return (
      <button
        data-inquiry-basket-target="true"
        type="button"
        onClick={onClick}
        aria-label={
          isZh
            ? `打开询盘清单 (${totalCount} 件商品)`
            : `Open inquiry list (${totalCount} items)`
        }
        className={triggerClassName}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      data-inquiry-basket-target="true"
      href={href}
      aria-label={
        isZh
          ? `查看询盘清单 (${totalCount} 件商品)`
          : `View inquiry list (${totalCount} items)`
      }
      className={triggerClassName}
    >
      {content}
    </Link>
  );
}