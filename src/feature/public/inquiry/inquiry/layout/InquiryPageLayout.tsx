"use client";

import type { ReactNode } from "react";
import InquiryAtelierBackdrop from "../components/presentation/InquiryAtelierBackdrop";
import InquiryAtelierHeader from "../components/presentation/InquiryAtelierHeader";

interface InquiryPageLayoutProps {
  headerAction?: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
}

export default function InquiryPageLayout({
  headerAction,
  children,
  aside,
}: InquiryPageLayoutProps) {
  return (
    <div className="relative isolate min-h-dvh overflow-hidden bg-[#f7efe3] text-[#351c17] [--primary:#351c17] [--secondary:#806e60] [--accent:#9b713b] [--border:#dac6ad] [--surface:#fffaf2] [--background:#f7efe3] [--foreground:#351c17] [background-image:radial-gradient(ellipse_at_0%_0%,#d1b18b55,transparent_35%),radial-gradient(ellipse_at_100%_65%,#e0c3a144,transparent_40%),linear-gradient(120deg,#fffaf1,#f3e7d8_60%,#fffaf1)] [&_input]:border-[#cfb99f] [&_input]:bg-[#fffdf8]/80 [&_input]:text-[#351c17] [&_input]:shadow-[inset_0_1px_3px_#6b45250a] [&_input]:focus-visible:ring-[#9d6c3e]/35 [&_textarea]:border-[#cfb99f] [&_textarea]:bg-[#fffdf8]/80 [&_textarea]:text-[#351c17] [&_label]:text-[#60483b] [&_button]:cursor-pointer [&_button:disabled]:cursor-not-allowed">
      <InquiryAtelierBackdrop />
      <div className="relative mx-auto max-w-[1440px] px-4 py-7 sm:px-8 lg:px-12 lg:py-10">
        <InquiryAtelierHeader action={headerAction} />

        {aside ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
            <main className="min-w-0 space-y-6">{children}</main>
            <aside className="space-y-4 lg:sticky lg:top-24">{aside}</aside>
          </div>
        ) : (
          <main>{children}</main>
        )}
      </div>
    </div>
  );
}
