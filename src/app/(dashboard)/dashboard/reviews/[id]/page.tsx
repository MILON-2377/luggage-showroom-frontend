import { Suspense } from "react";

import { CatalogSkeleton } from "@/src/feature/dashboard/catalog/components/shared";
import { ReviewDetailView } from "@/src/feature/dashboard/review/components/detail/ReviewDetailView";

type DashboardReviewDetailPageProps = {
    params: Promise<{
        id: string;
    }>;
};

async function ReviewDetailContent({
    params,
}: DashboardReviewDetailPageProps) {
    const { id } = await params;
    return <ReviewDetailView reviewId={id} />;
}

export default function DashboardReviewDetailPage({
    params,
}: DashboardReviewDetailPageProps) {
    return (
        <Suspense fallback={<CatalogSkeleton variant="form" rows={6} />}>
            <ReviewDetailContent params={params} />
        </Suspense>
    );
}