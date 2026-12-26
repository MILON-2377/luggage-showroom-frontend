"use client";

import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";

import { LogoutButton } from "@/src/feature/auth/logout/components/LogoutButton";
import { LanguageSwitcher } from "@/src/feature/common/components/LanguageSwitcher";

import type {
  DashboardLayoutDictionary,
  DashboardLocale,
} from "../../../types/dashboard-dictionary.types";

type SidebarFooterProps = {
  dict: DashboardLayoutDictionary;
  activeLocale: DashboardLocale;
  onNavigate?: () => void;
};

export function SidebarFooter({
  dict,
  activeLocale,
  onNavigate,
}: SidebarFooterProps) {
  return (
    <div className="space-y-4 border-t border-[#d5b581]/20 bg-black/10 p-5">
      <div className="rounded-xl border border-[#e5c997]/15 bg-[#fff0d3]/[0.06] p-3 shadow-[inset_0_1px_0_#ffebc00d]">
        <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#cbb5a1]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Globe className="size-3.5 text-[#e6c995]" aria-hidden="true" />
            {dict.languageLabel}
          </span>

          <span className="font-mono text-[10px] font-semibold text-[#e6c995]">
            {activeLocale.toUpperCase()}
          </span>
        </div>

        <LanguageSwitcher ariaLabel={dict.languageLabel} />
      </div>

      <div className="flex items-center justify-between px-1.5 text-[11px] text-[#cbb5a1]">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-500"
          />
          {dict.sessionActive}
        </span>

        <span className="rounded-full border border-[#d5b581]/20 bg-white/5 px-2 py-1 text-[9px] font-medium text-[#ead9bc]">
          {dict.roleLabel}
        </span>
      </div>

      <div className="space-y-2 pt-0.5 [&_button[data-slot=button]]:rounded-xl [&_button[data-slot=button]]:border-[#d5b581]/25 [&_button[data-slot=button]]:bg-white/5 [&_button[data-slot=button]]:text-[#f6e8d1] [&_button[data-slot=button]:hover]:bg-white/10">
        <LogoutButton />

        <Link
          href="/"
          onClick={onNavigate}
          className="group flex h-12 w-full items-center justify-between rounded-full border border-[#ebd4a3]/35 bg-gradient-to-br from-[#e4cda0] to-[#bc985f] px-3 text-xs font-semibold text-[#36241f] shadow-[0_3px_0_#765437] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c98e] motion-reduce:transform-none"
        >
          <span>{dict.storefront}</span>
          <span className="flex size-8 items-center justify-center rounded-full border border-[#f7e3b5] bg-gradient-to-br from-[#fff0c7] to-[#aa7e46] text-[#48291f] shadow-[0_2px_0_#805c33,inset_0_1px_0_white]">
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>
    </div>
  );
}