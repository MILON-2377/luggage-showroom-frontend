"use client";

import { useMemo } from "react";

import { useLanguage } from "@/src/providers";

import { DASHBOARD_SIDEBAR_FALLBACK_DICTIONARY } from "../constants/dashboard-navigation.constants";
import type {
  DashboardLayoutDictionary,
  DashboardLocale,
} from "../types/dashboard-dictionary.types";

export function useDashboardSidebarDictionary(
  dictionary?: DashboardLayoutDictionary,
) {
  const { locale } = useLanguage();
  const activeLocale: DashboardLocale = locale === "zh" ? "zh" : "en";

  const dict = useMemo<DashboardLayoutDictionary>(() => {
    const fallbackDict = DASHBOARD_SIDEBAR_FALLBACK_DICTIONARY[activeLocale];
    if (!dictionary) return fallbackDict;

    return {
      ...fallbackDict,
      ...dictionary,
      groups: {
        ...fallbackDict.groups,
        ...dictionary.groups,
      },
      nav: {
        ...fallbackDict.nav,
        ...dictionary.nav,
      },
    };
  }, [activeLocale, dictionary]);

  return { dict, activeLocale };
}