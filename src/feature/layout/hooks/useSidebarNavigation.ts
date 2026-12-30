"use client";

import { useCallback, useState } from "react";

export function useSidebarNavigation(pathname: string) {
  const [manuallyExpanded, setManuallyExpanded] = useState<
    Record<string, boolean>
  >({});

  const isRouteActive = useCallback(
    (href: string, exact = false): boolean => {
      if (!pathname) return false;
      if (exact || href === "/dashboard") {
        return pathname === href;
      }
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname],
  );

  const isGroupExpanded = useCallback(
    (itemHref: string): boolean => {
      if (typeof manuallyExpanded[itemHref] === "boolean") {
        return manuallyExpanded[itemHref];
      }
      return isRouteActive(itemHref);
    },
    [manuallyExpanded, isRouteActive],
  );

  const toggleGroup = useCallback(
    (itemHref: string) => {
      setManuallyExpanded((prev) => ({
        ...prev,
        [itemHref]: !isGroupExpanded(itemHref),
      }));
    },
    [isGroupExpanded],
  );

  return { isRouteActive, isGroupExpanded, toggleGroup };
}