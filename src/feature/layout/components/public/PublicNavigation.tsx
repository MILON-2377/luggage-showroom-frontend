"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  publicNavigation,
  resolvePublicNavigationLabel,
} from "@/src/feature/config/public-navigation";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

function PublicNavigationList({ pathname }: { pathname: string | null }) {
  const { t } = useLanguage();
  const links = t.mobileNavigation.links as Record<string, string | undefined>;

  return (
    <nav
      aria-label={t.mobileNavigation.navigationLabel ?? "Main navigation"}
      className="flex items-center gap-2.5 whitespace-nowrap xl:gap-3"
    >
      {publicNavigation.map((item) => {
        const label = resolvePublicNavigationLabel(item, links);
        const isActive =
          pathname !== null &&
          (pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(`${item.href}/`)));

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "text-[13px] font-medium transition-colors",
              isActive
                ? "font-semibold text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function PublicNavigationWithPathname() {
  const pathname = usePathname();
  return <PublicNavigationList pathname={pathname} />;
}

export function PublicNavigation() {
  return (
    <Suspense fallback={<PublicNavigationList pathname={null} />}>
      <PublicNavigationWithPathname />
    </Suspense>
  );
}