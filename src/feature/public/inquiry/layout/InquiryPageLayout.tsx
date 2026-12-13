"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { Badge } from "@/src/components/ui/badge";
import { buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

interface InquiryPageLayoutProps {
  headerAction?: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
}

export default function InquiryPageLayout({
  headerAction,
  children,
  aside,
}: InquiryPageLayoutProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <header className="border-b border-border pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/product"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "-ml-2.5 gap-1.5 rounded-xl text-xs text-secondary hover:text-primary",
              )}
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>{isZh ? "继续浏览产品目录" : "Back to Catalog"}</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <Badge
                variant="outline"
                className="gap-1.5 rounded-full border-accent/30 px-3 py-1 text-[11px] text-accent"
              >
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                <span>
                  {isZh ? "B2B 批发与 OEM/ODM 通道" : "B2B Wholesale & OEM/ODM"}
                </span>
              </Badge>
              {headerAction}
            </div>
          </div>

          <div className="mt-4 max-w-3xl">
            <h1 className="font-serif text-3xl font-normal tracking-tight text-primary sm:text-4xl">
              {isZh ? "提交采购与定制询盘" : "Request a Quotation & Sourcing Inquiry"}
            </h1>
            <p className="mt-2 text-xs leading-6 text-secondary sm:text-sm">
              {isZh
                ? "支持多款式合并询价、定制规格填写及设计稿附件上传。提交后将生成唯一询盘参考编号。"
                : "Combine multiple catalog items or custom specifications in a single inquiry, attach reference tech packs, and receive an instant inquiry reference number."}
            </p>
          </div>
        </header>

        {aside ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
            <main className="min-w-0 space-y-6">{children}</main>
            <aside className="space-y-4 lg:sticky lg:top-24">{aside}</aside>
          </div>
        ) : (
          <main className="mt-8">{children}</main>
        )}
      </div>
    </div>
  );
}