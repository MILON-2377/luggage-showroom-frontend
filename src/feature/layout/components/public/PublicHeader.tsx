import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { buttonVariants } from "@/src/components/ui/button";
import { LanguageSwitcher } from "@/src/feature/common/components/LanguageSwitcher";
import { cn } from "@/src/lib/utils";
import { PublicNavigation } from "./PublicNavigation";
import { MobileNavigation } from "./MobileNavigation";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md transition-all supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-1 px-2 min-[375px]:gap-3 min-[375px]:px-4 sm:px-6 lg:px-4 xl:gap-8 xl:px-8">
        {/* Brand */}
        <Link
          href="/"
          aria-label="CHU CHENG Home"
          className="group flex w-32 shrink-0 items-center rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40 min-[375px]:w-36 sm:w-44 lg:max-xl:w-36 xl:w-44"
        >
          <Image
            src="/footer/chu-cheng.webp"
            alt="初橙 CHU CHENG"
            width={2172}
            height={724}
            unoptimized
            priority
            className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-center lg:max-xl:[&_nav]:gap-3">
          <PublicNavigation />
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <div className="[&_button]:h-9 [&_button]:px-2 sm:[&_button]:px-3 [&_[role=group]]:rounded-md [&_button:first-child]:rounded-l-md [&_button:last-child]:rounded-r-md">
            <LanguageSwitcher />
          </div>
          <Link
            href="/inquiry"
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "group hidden gap-1.5 lg:inline-flex lg:max-xl:px-3 font-semibold shadow-sm transition-all hover:shadow-md",
            )}
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}