"use client";

import { useState } from "react";

export function RetryButton() {
  const [isRetrying, setIsRetrying] = useState(false);

  return (
    <button
      type="button"
      disabled={isRetrying}
      onClick={() => {
        setIsRetrying(true);
        window.location.reload();
      }}
      className="rounded-md border border-current px-5 py-2 text-sm font-medium transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isRetrying ? "Retrying…" : "Try again"}
    </button>
  );
}