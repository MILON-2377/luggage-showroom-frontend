import { Suspense } from "react";
import type { Metadata } from "next";

import InquiryWorkspace from "@/src/feature/public/inquiry/components/InquiryWorkspace";

export const metadata: Metadata = {
  title: "Inquiry & Quotation",
  description:
    "Submit a multi-product wholesale or OEM/ODM customization inquiry with reference attachments.",
};

export default function PublicInquiryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-background px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl animate-pulse space-y-6">
            <div className="h-24 rounded-2xl bg-surface" />
            <div className="h-96 rounded-3xl bg-surface" />
          </div>
        </div>
      }
    >
      <InquiryWorkspace />
    </Suspense>
  );
}