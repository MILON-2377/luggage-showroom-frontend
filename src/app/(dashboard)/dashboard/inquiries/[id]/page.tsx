import { Suspense } from "react";

import { CatalogSkeleton } from "@/src/feature/dashboard/catalog/components/shared";
import { InquiryDetailView } from "@/src/feature/dashboard/inquiry/components/detail/InquiryDetailView";

type InquiryDetailPageProps = {
    params: Promise<{
        id: string;
    }>;
};

async function InquiryDetailContent({ params }: InquiryDetailPageProps) {
    const { id } = await params;
    return <InquiryDetailView inquiryId={id} />;
}

export default function DashboardInquiryDetailPage({
    params,
}: InquiryDetailPageProps) {
    return (
        <Suspense fallback={<CatalogSkeleton variant="form" rows={6} />}>
            <InquiryDetailContent params={params} />
        </Suspense>
    );
}