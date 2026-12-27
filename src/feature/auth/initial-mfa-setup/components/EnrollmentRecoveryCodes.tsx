"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { useLanguage } from "@/src/providers";

export function EnrollmentRecoveryCodes({ codes }: { codes: string[] }) {
  const router = useRouter();
  const { t } = useLanguage();
  const labels = t.initialMfaSetup;
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  async function copyCodes() {
    try {
      await navigator.clipboard.writeText(codes.join("\n"));
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">{labels.complete}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-sm text-muted-foreground">{labels.save}</p>
          <ul className="grid gap-2 min-[400px]:grid-cols-2">
            {codes.map((code) => (
              <li key={code} className="rounded-md bg-muted p-2 text-center">
                <code translate="no" className="break-all">{code}</code>
              </li>
            ))}
          </ul>
          <Button variant="outline" className="w-full" onClick={copyCodes}>
            {copyState === "copied" ? labels.copied : labels.copy}
          </Button>
          {copyState === "failed" && <p role="alert">{labels.copyFailed}</p>}
          <Button className="w-full" onClick={() => router.replace("/login")}>
            {labels.login}
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
