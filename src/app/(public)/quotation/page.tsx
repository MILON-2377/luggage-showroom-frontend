import { Suspense } from "react";

import { PublicQuotationView } from "@/src/feature/public/quotation";
import QuotationLoadingState from "@/src/feature/public/quotation/components/states/QuotationLoadingState";

type QuotationPageProps = {
  searchParams: Promise<{ token?: string }>;
};

async function QuotationContent({ searchParams }: QuotationPageProps) {
  const { token = "" } = await searchParams;

  return <PublicQuotationView token={token} />;
}

export default function QuotationPage({ searchParams }: QuotationPageProps) {
  return (
    <Suspense fallback={<QuotationLoadingState />}>
      <QuotationContent searchParams={searchParams} />
    </Suspense>
  );
}