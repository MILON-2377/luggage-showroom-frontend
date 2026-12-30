import { Suspense } from "react";

import { CatalogSkeleton } from "@/src/feature/dashboard/catalog/components/shared";
import { ReviewsListView } from "@/src/feature/dashboard/review/components/list/ReviewsListView";

export default function DashboardReviewsPage() {
    return (
        <Suspense fallback={<CatalogSkeleton variant="table" rows={6} />}>
            <ReviewsListView />
        </Suspense>
    );
}