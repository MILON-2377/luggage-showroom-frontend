import { Suspense } from "react";

import { InvitationAcceptForm } from "@/src/feature/auth/invitation/components/InvitationAcceptForm";

type InvitationPageProps = {
  searchParams: Promise<{ token?: string }>;
};

async function InvitationContent({ searchParams }: InvitationPageProps) {
  const { token = "" } = await searchParams;
  return <InvitationAcceptForm token={token} />;
}

export default function InvitationPage(props: InvitationPageProps) {
  return (
    <main className="mx-auto max-w-xl p-6">
      <Suspense
        fallback={
          <div className="rounded-md border border-border p-6 text-sm text-muted-foreground">
            Loading invitation...
          </div>
        }
      >
        <InvitationContent {...props} />
      </Suspense>
    </main>
  );
}