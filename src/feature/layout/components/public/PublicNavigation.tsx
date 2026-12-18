"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  publicNavigation,
  resolvePublicNavigationLabel,
} from "@/src/feature/config/public-navigation";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

export function PublicNavigation() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const links = t.mobileNavigation.links as Record<string, string | undefined>;

  return (
    <nav
      aria-label={t.mobileNavigation.navigationLabel ?? "Main navigation"}
      className="hidden items-center gap-7 lg:flex"
    >
      {publicNavigation.map((item) => {
        const label = resolvePublicNavigationLabel(item, links);
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "text-sm font-medium transition-colors",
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