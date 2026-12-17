"use client";

import Link from "next/link";
import { FileX2, RefreshCw } from "lucide-react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import type { QuotationApiError } from "../../types/quotation.types";

interface QuotationErrorStateProps {
  error: QuotationApiError;
  onRetry: () => void;
}

export default function QuotationErrorState({
  error,
  onRetry,
}: QuotationErrorStateProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const isNotFoundOrExpired = error.status === 404 || error.status === 410;

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <div className="rounded-3xl border border-border bg-background p-8 sm:p-10">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-surface text-secondary">
          <FileX2 className="size-6" aria-hidden="true" />
        </div>

        <h1 className="mt-4 font-serif text-2xl font-normal text-primary sm:text-3xl">
          {isNotFoundOrExpired
            ? isZh
              ? "报价单链接无效或已失效"
              : "Quotation Link Unavailable"
            : isZh
              ? "无法加载报价单"
              : "Unable to Load Quotation"}
        </h1>

        <p className="mt-2 text-xs leading-6 text-secondary sm:text-sm">
          {error.message}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {!isNotFoundOrExpired && (
            <Button
              type="button"
              variant="outline"
              onClick={onRetry}
              className="gap-1.5 rounded-xl text-xs"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              <span>{isZh ? "重新加载" : "Try Again"}</span>
            </Button>
          )}

          <Link
            href="/products"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "rounded-xl text-xs",
            )}
          >
            {isZh ? "浏览产品目录" : "Browse Catalog"}
          </Link>

          <Link
            href="/inquiry"
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "rounded-xl text-xs",
            )}
          >
            {isZh ? "提交新询盘" : "Request New Quote"}
          </Link>
        </div>
      </div>
    </div>
  );
}