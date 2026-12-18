import { Suspense } from "react";

import { QuotationsListView } from "@/src/feature/dashboard/quotation/components";

export default function DashboardQuotationsPage() {
    return (
        <Suspense fallback={null}>
            <QuotationsListView />
        </Suspense>
    );
}