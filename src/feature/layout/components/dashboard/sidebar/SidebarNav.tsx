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
  isSuperAdmin: boolean;
  onNavigate?: () => void;
};

function SidebarNavContent({
  dict,
  isSuperAdmin,
  pathname,
  onNavigate,
}: SidebarNavProps & { pathname: string }) {
  const { isRouteActive, isGroupExpanded, toggleGroup } =
    useSidebarNavigation(pathname);
  const items = isSuperAdmin
    ? DASHBOARD_NAV_ITEMS
    : DASHBOARD_NAV_ITEMS.filter((item) => !["adminAccounts", "roleManagement", "auditLogs"].includes(item.key));

  return (
    <div className="space-y-8 px-4 py-7">
      {NAV_GROUPS.map((groupKey, groupIndex) => (
        <SidebarNavGroup
          key={groupKey}
          label={dict.groups[groupKey]}
          items={items.filter((item) => item.group === groupKey)}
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

function SidebarNavWithPathname({
  dict,
  isSuperAdmin,
  onNavigate,
}: SidebarNavProps) {
  const pathname = usePathname();
  return (
    <SidebarNavContent
      dict={dict}
      isSuperAdmin={isSuperAdmin}
      pathname={pathname}
      onNavigate={onNavigate}
    />
  );
}

export function SidebarNav({ dict, isSuperAdmin, onNavigate }: SidebarNavProps) {
  return (
    <Suspense
      fallback={
        <SidebarNavContent
          dict={dict}
          pathname=""
          isSuperAdmin={isSuperAdmin}
          onNavigate={onNavigate}
        />
      }
    >
      <SidebarNavWithPathname
        dict={dict}
        isSuperAdmin={isSuperAdmin}
        onNavigate={onNavigate}
      />
    </Suspense>
  );
}
