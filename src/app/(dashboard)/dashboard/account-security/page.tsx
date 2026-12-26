import {
  AccountSecurityHeader,
  AccountSecurityOverviewRail,
  ChangePasswordCard,
  PasskeyCard,
  RecoveryCodesCard,
  SessionManagementCard,
  TotpManagementCard,
} from "@/src/feature/dashboard/account-security";

export default function AccountSecurityPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <AccountSecurityHeader />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <AccountSecurityOverviewRail />

        <div className="min-w-0 space-y-8">
          <section id="passkeys" className="scroll-mt-6">
            <PasskeyCard />
          </section>

          <section id="password" className="scroll-mt-6">
            <ChangePasswordCard />
          </section>

          <section id="totp" className="scroll-mt-6"><TotpManagementCard /></section>

          <section id="recovery-codes" className="scroll-mt-6">
            <RecoveryCodesCard />
          </section>

          <section id="sessions" className="scroll-mt-6">
            <SessionManagementCard />
          </section>
        </div>
      </div>
    </main>
  );
}
