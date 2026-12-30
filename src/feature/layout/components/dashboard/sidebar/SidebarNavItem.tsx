"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type { DashboardLayoutDictionary } from "../../../types/dashboard-dictionary.types";
import type { DashboardNavItem } from "../../../types/dashboard-navigation.types";

type SidebarNavItemProps = {
  item: DashboardNavItem;
  dict: DashboardLayoutDictionary;
  pathname: string;
  active: boolean;
  expanded: boolean;
  hasActiveChild: boolean;
  isRouteActive: (href: string, exact?: boolean) => boolean;
  onToggleGroup: (href: string) => void;
  onNavigate?: () => void;
};

const ACTIVE_PILL_CLASSES =
  "border-[#f1cf8b]/60 bg-[radial-gradient(ellipse_at_30%_0%,#a65b52_0%,#5b2733_50%,#301821_100%)] font-semibold text-[#fff0d8] shadow-[0_3px_12px_#00000055,inset_0_1px_0_#f7d29899,inset_0_-1px_0_#d0a26166]";

const INACTIVE_PILL_CLASSES =
  "text-[#d9c5b8] hover:translate-x-1 hover:bg-white/[0.08] hover:text-[#fff4df] hover:shadow-[inset_0_1px_0_#e9ce9b26,0_6px_12px_#160b1226] motion-reduce:transform-none";

export function SidebarNavItem({
  item,
  dict,
  pathname,
  active,
  expanded,
  hasActiveChild,
  isRouteActive,
  onToggleGroup,
  onNavigate,
}: SidebarNavItemProps) {
  const Icon = item.icon;
  const hasChildren = Boolean(item.children?.length);

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={`group relative flex min-h-12 items-center gap-3 rounded-2xl border border-transparent px-3 py-3 text-[13px] transition-[background-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c98e] motion-reduce:transition-none ${
          active ? ACTIVE_PILL_CLASSES : INACTIVE_PILL_CLASSES
        }`}
      >
        {active && (
          <span
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-0 w-[3px] rounded-r bg-[#f2d295] shadow-[0_0_12px_#dfb77399]"
          />
        )}

        <Icon
          className={`size-8 shrink-0 rounded-full border border-current/20 bg-gradient-to-br from-white/10 to-black/10 p-[7px] shadow-[inset_0_1px_0_#fff1ce1a] transition-colors ${
            active ? "text-current" : "text-[#c8a57c] group-hover:text-[#ffe5ae]"
          }`}
          aria-hidden="true"
        />

        <span className="truncate">{dict.nav[item.key]}</span>
      </Link>
    );
  }

  return (
    <div className="space-y-2">
      <div
        className={`group flex items-center justify-between rounded-2xl border border-transparent transition-[background-color,box-shadow,transform] duration-200 motion-reduce:transition-none ${
          active && !hasActiveChild
            ? ACTIVE_PILL_CLASSES
            : active
              ? "bg-white/[0.07] font-medium text-[#f5e6cd]"
              : INACTIVE_PILL_CLASSES
        }`}
      >
        <Link
          href={item.href}
          onClick={onNavigate}
          aria-current={pathname === item.href ? "page" : undefined}
          className="relative flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-xl py-2.5 pr-1.5 pl-3 text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c98e]"
        >
          {active && !hasActiveChild && (
            <span
              aria-hidden="true"
              className="absolute top-5 bottom-5 left-0 w-[3px] rounded-r bg-[#f2d295] shadow-[0_0_12px_#dfb77399]"
            />
          )}

          <Icon
            className={`size-8 shrink-0 rounded-full border border-current/20 bg-gradient-to-br from-white/10 to-black/10 p-[7px] shadow-[inset_0_1px_0_#fff1ce1a] transition-colors ${
              active ? "text-current" : "text-[#c8a57c] group-hover:text-[#ffe5ae]"
            }`}
            aria-hidden="true"
          />

          <span className="truncate">{dict.nav[item.key]}</span>
        </Link>

        <button
          type="button"
          onClick={() => onToggleGroup(item.href)}
          aria-expanded={expanded}
          aria-label={`Toggle ${dict.nav[item.key]} menu`}
          className="mr-2 inline-flex size-8 shrink-0 items-center justify-center rounded-xl text-current transition-colors hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c98e]"
        >
          <ChevronRight
            className={`size-3.5 transition-transform duration-200 ${
              expanded ? "rotate-90" : "rotate-0"
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {expanded && item.children && (
        <ul className="mt-3 ml-7 space-y-2 border-l border-[#d9b57a]/25 pl-3">
          {item.children.map((subItem) => {
            const SubIcon = subItem.icon;
            const subActive = isRouteActive(subItem.href, subItem.exact);

            return (
              <li key={subItem.href}>
                <Link
                  href={subItem.href}
                  onClick={onNavigate}
                  aria-current={subActive ? "page" : undefined}
                  className={`group flex min-h-10 items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c98e] ${
                    subActive
                      ? "bg-[#ecd3a0]/15 font-semibold text-[#ffe4ad] ring-1 ring-inset ring-[#e2c28b]/20"
                      : "text-[#d9c5b8] hover:bg-white/[0.07] hover:text-[#fff4df]"
                  }`}
                >
                  {SubIcon ? (
                    <SubIcon
                      className={`size-3.5 shrink-0 ${
                        subActive
                          ? "text-current"
                          : "text-[#c8a57c] group-hover:text-[#ffe5ae]"
                      }`}
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className={`size-1.5 shrink-0 rounded-full ${
                        subActive ? "bg-[#e1c18b]" : "bg-[#c8a57c]/40"
                      }`}
                    />
                  )}

                  <span className="truncate">{dict.nav[subItem.key]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}