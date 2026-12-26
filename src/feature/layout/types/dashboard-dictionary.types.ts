import type {
  DashboardCatalogSubKey,
  DashboardNavGroupKey,
  DashboardNavKey,
} from "./dashboard-navigation.types";

export type DashboardLocale = "en" | "zh";

export type DashboardPageMeta = {
  badge: string;
  title: string;
};

export type DashboardNavLabelKey = DashboardNavKey | DashboardCatalogSubKey;

export type DashboardLayoutDictionary = {
  brandSubtitle: string;
  groups: Record<DashboardNavGroupKey, string>;
  nav: Record<DashboardNavLabelKey, string>;
  sessionActive: string;
  roleLabel: string;
  storefront: string;
  languageLabel: string;
  signOut: string;
};

export type DashboardDictionary = Record<DashboardNavKey, DashboardPageMeta> & {
  layout: DashboardLayoutDictionary;
};