import type { LucideIcon } from "lucide-react";

export type DashboardNavGroup = "operations" | "system";
export type DashboardNavGroupKey = DashboardNavGroup;

export type DashboardNavKey =
  | "overview"
  | "catalog"
  | "inquiries"
  | "quotations"
  | "reviews"
  | "faqs"
  | "customers"
  | "notifications"
  | "visitors"
  | "accountSecurity"
  | "profile"
  | "security"
  | "adminAccounts"
  | "roleManagement"
  | "auditLogs";

export type DashboardCatalogSubKey =
  | "catalogOverview"
  | "catalogProducts"
  | "catalogCategories"
  | "catalogAttributes";

export type DashboardSubNavItem = {
  key: DashboardCatalogSubKey;
  href: string;
  icon?: LucideIcon;
  exact?: boolean;
};

export type DashboardNavItem = {
  key: DashboardNavKey;
  code: string;
  href: string;
  icon: LucideIcon;
  group: DashboardNavGroup;
  children?: readonly DashboardSubNavItem[];
  childrenKey?: never;
};

export type DashboardNavSection = {
  group: DashboardNavGroupKey;
  items: readonly DashboardNavItem[];
};
