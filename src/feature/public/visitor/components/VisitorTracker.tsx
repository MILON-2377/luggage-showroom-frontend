"use client";

import { Suspense } from "react";

import { useVisitor } from "../hooks/useVisitor";

export function VisitorTracker() {
  return (
    <Suspense fallback={null}>
      <VisitorTrackerContent />
    </Suspense>
  );
}

function VisitorTrackerContent() {
    useVisitor();

    return null;
}
