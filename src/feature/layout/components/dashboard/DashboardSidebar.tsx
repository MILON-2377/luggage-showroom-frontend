"use client";

import type { DashboardLayoutDictionary } from "../../types/dashboard-dictionary.types";
import { useAuth } from "@/src/providers/AuthProvider";
import { useDashboardSidebarDictionary } from "../../hooks/useDashboardSidebarDictionary";
import { SidebarBrandHeader } from "./sidebar/SidebarBrandHeader"; 
import { SidebarFooter } from "./sidebar/SidebarFooter";
import { SidebarNav } from "./sidebar/SidebarNav"; 

type DashboardSidebarProps = {
  dictionary?: DashboardLayoutDictionary;
  onNavigate?: () => void;
};

export function DashboardSidebar({
  dictionary,
  onNavigate,
}: DashboardSidebarProps) {
  const { dict, activeLocale } = useDashboardSidebarDictionary(dictionary);
  const { user } = useAuth();
  const isSuperAdmin = user?.roles.includes("super_admin") ?? false;

  return (
    <aside className="relative flex h-full min-h-0 w-full shrink-0 flex-col justify-between overflow-y-auto overscroll-contain rounded-[26px] border border-[#e2c387]/45 bg-[linear-gradient(155deg,#60323a70,#261d2270_45%,#141113aa)] text-[#f6ecda] shadow-[inset_0_0_0_3px_#20171d66,inset_0_0_0_4px_#e0c18b14,8px_15px_45px_#00000060] backdrop-blur-2xl backdrop-saturate-150 [scrollbar-color:#9d7858_transparent] [scrollbar-width:thin] supports-[not(backdrop-filter:blur(1px))]:bg-[#2b1921] lg:w-[248px]">
      <div className="flex flex-col">
        <SidebarBrandHeader
          brandSubtitle={dict.brandSubtitle}
          onNavigate={onNavigate}
        />
        <SidebarNav
          dict={dict}
          isSuperAdmin={isSuperAdmin}
          onNavigate={onNavigate}
        />
      </div>

      <SidebarFooter
        dict={dict}
        activeLocale={activeLocale}
        onNavigate={onNavigate}
      />
    </aside>
  );
}
