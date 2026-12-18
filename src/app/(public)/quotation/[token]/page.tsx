import { Suspense } from "react";
import type { Metadata } from "next";

import { PublicQuotationView } from "@/src/feature/public/quotation";
import QuotationLoadingState from "@/src/feature/public/quotation/components/states/QuotationLoadingState";

export const metadata: Metadata = {
  title: "Quotation | BAGGUAGE",
  description: "Review commercial quotation details, download PDF, and respond.",
  referrer: "no-referrer",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

interface PublicQuotationPageProps {
  params: Promise<{ token: string }>;
}

async function QuotationContent({
  params,
}: PublicQuotationPageProps) {
  const { token } = await params;

  return <PublicQuotationView token={token} />;
}

export default function PublicQuotationPage({
  params,
}: PublicQuotationPageProps) {
  return (
    <Suspense fallback={<QuotationLoadingState />}>
      <QuotationContent params={params} />
    </Suspense>
  );
}