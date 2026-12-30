"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

type SidebarBrandHeaderProps = {
  brandSubtitle: string;
  onNavigate?: () => void;
};

export function SidebarBrandHeader({
  brandSubtitle,
  onNavigate,
}: SidebarBrandHeaderProps) {
  return (
    <div className="flex min-h-36 items-center justify-start border-b border-[#d5b581]/20 px-5 py-6">
      <Link
        href="/dashboard"
        onClick={onNavigate}
        className="flex min-w-0 items-center gap-3 rounded-xl py-1 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c98e]"
      >
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#f5dfae] bg-gradient-to-br from-[#f3e2b8] to-[#b28b53] font-serif text-lg font-semibold text-[#522e2b] shadow-[2px_4px_0_#795633,inset_0_1px_0_#fff9e6]">
          <ShoppingBag className="size-5" strokeWidth={1.3} aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <div className="truncate font-serif text-[20px] font-medium tracking-[0.08em] text-[#fff2dc]">
            BAGGUAGE
          </div>
          <div className="mt-1 truncate text-[10px] text-[#c7ad98]">
            {brandSubtitle}
          </div>
        </div>
      </Link>
    </div>
  );
}