"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/src/components/ui/button";
import { useStepUpVerification } from "../hooks/useStepUpVerification";
import { authSecurityApi } from "../api/auth-security.api";

export function TotpManagementCard() {
  const stepUp = useStepUpVerification();
  const [enrollment, setEnrollment] = useState<Awaited<ReturnType<typeof authSecurityApi.getTotpReplacementOptions>> | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function beginReplacement() {
    setBusy(true); setError(null); setNotice(null); setEnrollment(null);
    try { setEnrollment(await authSecurityApi.getTotpReplacementOptions()); }
    catch (err) { setError(err instanceof Error ? err.message : "Could not start authenticator replacement."); }
    finally { setBusy(false); }
  }

  async function verifyReplacement(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enrollment || !/^\d{6}$/.test(code)) { setError("Enter the six digit code from your authenticator app."); return; }
    setBusy(true); setError(null);
    try {
      const proof = await stepUp.verifySignedIn("replace_totp");
      const result = await authSecurityApi.verifyTotpReplacement({ enrollment_token: enrollment.enrollment_token, code, step_up: proof });
      setEnrollment(null); setCode(""); setNotice(result.message);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not replace authenticator."); }
    finally { setBusy(false); }
  }

  async function revoke() {
    if (!window.confirm("Remove your authenticator app? This removes TOTP from this account and may require another MFA method for sign-in.")) return;
    setBusy(true); setError(null); setNotice(null);
    try { const proof = await stepUp.verifySignedIn("revoke_totp"); const result = await authSecurityApi.revokeTotp({ step_up: proof }); setNotice(result.message); setEnrollment(null); }
    catch (err) { setError(err instanceof Error ? err.message : "Could not remove authenticator."); }
    finally { setBusy(false); }
  }

  return <section className="space-y-4 rounded-xl border border-border bg-card p-5">
    <div><h2 className="text-lg font-semibold">Authenticator app</h2><p className="mt-1 text-sm text-muted-foreground">Replace the TOTP secret or remove the authenticator after passkey verification.</p></div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}{stepUp.error && <p role="alert" className="text-sm text-destructive">{stepUp.error.message}</p>}{notice && <p role="status" className="text-sm text-emerald-700">{notice}</p>}
    {!enrollment ? <Button type="button" variant="outline" disabled={busy} onClick={beginReplacement}>{busy ? "Preparing…" : "Replace authenticator"}</Button> : <form onSubmit={verifyReplacement} className="space-y-4 rounded-lg border border-border p-4">
      <p className="text-sm">Scan this QR code with your authenticator app. Enrollment expires {new Date(enrollment.expires_at).toLocaleString()}.</p>
      <QRCodeSVG value={enrollment.provisioning_uri} size={192} aria-label="Authenticator replacement QR code" />
      <p className="break-all font-mono text-sm">Manual secret: {enrollment.secret}</p>
      <label className="block text-sm">6 digit code<input className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))} /></label>
      <div className="flex gap-2"><Button type="submit" disabled={busy || code.length !== 6}>{busy ? "Verifying…" : "Verify and replace"}</Button><Button type="button" variant="outline" disabled={busy} onClick={() => { setEnrollment(null); setCode(""); }}>Cancel</Button></div>
    </form>}
    <Button type="button" variant="destructive" disabled={busy} onClick={revoke}>Remove authenticator</Button>
  </section>;
}
