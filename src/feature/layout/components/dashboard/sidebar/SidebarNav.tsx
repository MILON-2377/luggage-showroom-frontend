"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";

import { DASHBOARD_NAV_ITEMS } from "../../../constants/dashboard-navigation.constants";
import type { DashboardLayoutDictionary } from "../../../types/dashboard-dictionary.types";
import type { DashboardNavGroupKey } from "../../../types/dashboard-navigation.types";
import { useSidebarNavigation } from "../../../hooks/useSidebarNavigation";
import { SidebarNavGroup } from "./SidebarNavGroup";

const NAV_GROUPS: readonly DashboardNavGroupKey[] = ["operations", "system"];

type SidebarNavProps = {
  dict: DashboardLayoutDictionary;
  onNavigate?: () => void;
};

function SidebarNavContent({
  dict,
  pathname,
  onNavigate,
}: SidebarNavProps & { pathname: string }) {
  const { isRouteActive, isGroupExpanded, toggleGroup } =
    useSidebarNavigation(pathname);

  return (
    <div className="space-y-8 px-4 py-7">
      {NAV_GROUPS.map((groupKey, groupIndex) => (
        <SidebarNavGroup
          key={groupKey}
          label={dict.groups[groupKey]}
          items={DASHBOARD_NAV_ITEMS.filter((item) => item.group === groupKey)}
          showSeparator={groupIndex > 0}
          dict={dict}
          pathname={pathname}
          isRouteActive={isRouteActive}
          isGroupExpanded={isGroupExpanded}
          onToggleGroup={toggleGroup}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  );
}

function SidebarNavWithPathname({ dict, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  return (
    <SidebarNavContent
      dict={dict}
      pathname={pathname}
      onNavigate={onNavigate}
    />
  );
}

export function SidebarNav({ dict, onNavigate }: SidebarNavProps) {
  return (
    <Suspense
      fallback={
        <SidebarNavContent dict={dict} pathname="" onNavigate={onNavigate} />
      }
    >
      <SidebarNavWithPathname dict={dict} onNavigate={onNavigate} />
    </Suspense>
  );
}