import { Suspense } from "react";
import type { Metadata } from "next";

import { PublicReviewsView } from "@/src/feature/public/review/components/PublicReviewsView";

export const metadata: Metadata = {
  title: "Client Reviews | BAGGUAGE",
  description:
    "Read verified partner reviews and share your experience working with us.",
};

function ReviewsPageFallback() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-16 md:px-8 md:py-24">
      <div className="h-56 animate-pulse rounded-2xl border border-border bg-surface/60" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-64 animate-pulse rounded-2xl border border-border bg-surface/60"
          />
        ))}
      </div>
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <Suspense fallback={<ReviewsPageFallback />}>
      <PublicReviewsView />
    </Suspense>
  );
}