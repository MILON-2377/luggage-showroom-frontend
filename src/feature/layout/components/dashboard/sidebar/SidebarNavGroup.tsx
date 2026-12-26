"use client";

import { Separator } from "@/src/components/ui/seperator";

import type { DashboardLayoutDictionary } from "../../../types/dashboard-dictionary.types";
import type { DashboardNavItem } from "../../../types/dashboard-navigation.types";
import { SidebarNavItem } from "./SidebarNavItem";

type SidebarNavGroupProps = {
  label: string;
  items: DashboardNavItem[];
  showSeparator: boolean;
  dict: DashboardLayoutDictionary;
  pathname: string;
  isRouteActive: (href: string, exact?: boolean) => boolean;
  isGroupExpanded: (href: string) => boolean;
  onToggleGroup: (href: string) => void;
  onNavigate?: () => void;
};

export function SidebarNavGroup({
  label,
  items,
  showSeparator,
  dict,
  pathname,
  isRouteActive,
  isGroupExpanded,
  onToggleGroup,
  onNavigate,
}: SidebarNavGroupProps) {
  return (
    <div>
      {showSeparator && <Separator className="mb-6 bg-[#d5b581]/15" />}

      <nav aria-label={label}>
        <div className="mb-4 px-3 text-[9px] font-semibold tracking-[0.24em] text-[#c9ae94] uppercase">
          {label}
        </div>

        <ul className="space-y-2">
          {items.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const active = isRouteActive(item.href);
            const expanded = hasChildren && isGroupExpanded(item.href);
            const hasActiveChild = Boolean(
              item.children?.some((sub) => isRouteActive(sub.href, sub.exact)),
            );

            return (
              <li key={item.href}>
                <SidebarNavItem
                  item={item}
                  dict={dict}
                  pathname={pathname}
                  active={active}
                  expanded={expanded}
                  hasActiveChild={hasActiveChild}
                  isRouteActive={isRouteActive}
                  onToggleGroup={onToggleGroup}
                  onNavigate={onNavigate}
                />
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}