import { KeyRound, LockKeyhole, ShieldAlert, Smartphone, TicketCheck } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

const SECTIONS = [
  {
    id: "passkeys",
    label: "Passkeys",
    description: "Biometrics, device PIN, or security keys",
    icon: KeyRound,
  },
  {
    id: "password",
    label: "Password",
    description: "Primary account credential",
    icon: LockKeyhole,
  },
  { id: "recovery-codes", label: "Recovery codes", description: "One-time account recovery credentials", icon: TicketCheck },
  { id: "sessions", label: "Active sessions", description: "Devices currently signed in", icon: Smartphone },
] as const;

export function AccountSecurityOverviewRail() {
  return (
    <aside className="space-y-4 lg:sticky lg:top-6">
      <nav aria-label="Security sections" className="space-y-1.5">
        {SECTIONS.map(({ id, label, description, icon: Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex items-start gap-3 rounded-lg border border-transparent p-3 transition-colors hover:border-border hover:bg-muted/50"
          >
            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border bg-background">
              <Icon className="size-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium leading-none">{label}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {description}
              </p>
            </div>
          </a>
        ))}
      </nav>

      <Card className="bg-muted/30">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="size-4 text-primary" />
            <CardTitle className="text-sm">Recommended Setup</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Keep at least two passkeys registered—one on your primary laptop and
            one synced to your phone—so you never lose access.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          Sensitive actions such as adding or revoking passkeys require step-up
          verification.
        </CardContent>
      </Card>
    </aside>
  );
}
