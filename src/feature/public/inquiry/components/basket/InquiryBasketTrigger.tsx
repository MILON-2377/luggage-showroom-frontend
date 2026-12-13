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
      <ShoppingBag className="size-4 text-accent" aria-hidden="true" />
      <span>{isZh ? "询盘清单" : "Inquiry List"}</span>
      <Badge
        variant="secondary"
        className="ml-0.5 rounded-full px-2 py-0.5 font-mono text-[11px] tabular-nums"
      >
        {totalCount}
      </Badge>
    </>
  );

  const triggerClassName = cn(
    buttonVariants({ variant: "outline", size: "sm" }),
    "h-10 gap-2 rounded-full border-border bg-surface px-4 text-xs text-primary hover:border-accent/40",
    className,
  );

  if (onClick) {
    return (
      <button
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