// src/app/(dashboard)/dashboard/quotations/[id]/page.tsx
import { Suspense } from "react";

import { QuotationDetailView } from "@/src/feature/dashboard/quotation/components";

type QuotationDetailPageProps = {
    params: Promise<{
        id: string;
    }>;
};

async function QuotationDetailContent({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return <QuotationDetailView quotationId={id} />;
}

function QuotationDetailFallback() {
    return (
        <div className="space-y-4 p-6">
            <div className="h-7 w-56 animate-pulse rounded bg-[var(--surface)]" />
            <div className="h-48 w-full animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)]" />
        </div>
    );
}

export default function DashboardQuotationDetailPage({
    params,
}: QuotationDetailPageProps) {
    return (
        <Suspense fallback={<QuotationDetailFallback />}>
            <QuotationDetailContent params={params} />
        </Suspense>
    );
}