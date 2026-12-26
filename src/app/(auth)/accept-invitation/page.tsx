import { Suspense } from "react";

import { InvitationAcceptForm } from "@/src/feature/auth/invitation/components/InvitationAcceptForm";

export default function AcceptInvitationPage() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <Suspense
        fallback={
          <div className="rounded-md border border-border p-6 text-sm text-muted-foreground">
            Loading invitation...
          </div>
        }
      >
        <InvitationAcceptForm />
      </Suspense>
    </main>
  );
}
