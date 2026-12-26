"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/src/components/ui/button";
import { useStepUpVerification } from "../hooks/useStepUpVerification";
import { authSecurityApi } from "../api/auth-security.api";

export function RecoveryCodesCard() {
  const stepUp = useStepUpVerification();
  const [codes, setCodes] = useState<string[] | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const regenerate = useMutation({
    mutationFn: async () => {
      const proof = await stepUp.verifySignedIn("regenerate_recovery_codes");
      return authSecurityApi.regenerateRecoveryCodes({ step_up: proof });
    },
    onSuccess: (result) => {
      setCodes(result.recovery_codes);
      setFeedback("New recovery codes generated. Save them now; they will not be shown again.");
    },
  });

  async function copyCodes() {
    if (!codes) return;
    try {
      await navigator.clipboard.writeText(codes.join("\n"));
      setFeedback("Recovery codes copied.");
    } catch {
      setFeedback("Clipboard access failed. Download or copy the codes manually.");
    }
  }

  function downloadCodes() {
    if (!codes) return;
    const blobUrl = URL.createObjectURL(new Blob([codes.join("\n")], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = "admin-recovery-codes.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 0);
  }

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-5">
      <div>
        <h2 className="text-lg font-semibold">Recovery codes</h2>
        <p className="mt-1 text-sm text-muted-foreground">Regenerating replaces every currently available recovery code.</p>
      </div>
      <Button type="button" disabled={regenerate.isPending || stepUp.isPending} onClick={() => { setCodes(null); setFeedback(null); regenerate.mutate(); }}>
        {regenerate.isPending || stepUp.isPending ? "Verifying and regenerating…" : "Regenerate recovery codes"}
      </Button>
      {regenerate.isError && <p role="alert" className="text-sm text-destructive">{regenerate.error.message}</p>}
      {stepUp.error && <p role="alert" className="text-sm text-destructive">{stepUp.error.message}</p>}
      {codes && (
        <div className="space-y-3 rounded-lg border border-amber-500/40 bg-amber-500/5 p-4">
          <p className="text-sm font-medium">Save these codes now. They are only shown after regeneration.</p>
          <ol className="grid grid-cols-1 gap-2 font-mono text-sm sm:grid-cols-2">
            {codes.map((code, index) => <li key={`${index}-${code}`} className="rounded border border-border bg-background px-3 py-2">{code}</li>)}
          </ol>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={copyCodes}>Copy codes</Button>
            <Button type="button" variant="outline" onClick={downloadCodes}>Download codes</Button>
          </div>
        </div>
      )}
      {feedback && <p role="status" className="text-sm text-muted-foreground">{feedback}</p>}
    </section>
  );
}
