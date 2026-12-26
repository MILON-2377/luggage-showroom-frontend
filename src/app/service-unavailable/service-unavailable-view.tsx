import { RetryButton } from "./retry-button";

export function ServiceUnavailableView() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <h1 className="text-2xl font-semibold">
          Service temporarily unavailable
        </h1>
        <p className="text-sm opacity-70">
          We couldn&apos;t reach the server just now. Your session is still
          active, so you don&apos;t need to sign in again. Please try again in a
          moment.
        </p>
        <RetryButton />
      </div>
    </main>
  );
}