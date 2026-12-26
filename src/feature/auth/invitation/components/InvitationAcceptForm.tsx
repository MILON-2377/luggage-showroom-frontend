"use client";

import { useEffect, useState } from "react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

import {
  useAcceptInvitationMutation,
  useValidateInvitationMutation,
} from "../hooks/useInvitationFlow";

export interface InvitationAcceptFormProps {
  token: string;
}

export function InvitationAcceptForm({ token }: InvitationAcceptFormProps) {
  const validateMutation = useValidateInvitationMutation();
  const acceptMutation = useAcceptInvitationMutation();

  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [timezone, setTimezone] = useState("UTC");
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    if (token) {
      validateMutation.mutate({ token });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  if (!token) {
    return (
      <div className="rounded-md border border-border p-6 text-sm text-destructive">
        Missing invitation token.
      </div>
    );
  }

  if (validateMutation.isPending) {
    return (
      <div className="rounded-md border border-border p-6 text-sm text-muted-foreground">
        Validating invitation...
      </div>
    );
  }

  if (validateMutation.error) {
    return (
      <div className="rounded-md border border-border p-6 text-sm text-destructive">
        {validateMutation.error.message}
      </div>
    );
  }

  if (acceptMutation.data) {
    return (
      <div className="rounded-md border border-border p-6 space-y-2">
        <h2 className="text-base font-semibold">Invitation Accepted</h2>
        <p className="text-sm text-muted-foreground">
          Continue MFA enrollment using your enrollment token. Expires{" "}
          {new Date(acceptMutation.data.enrollment_expires_at).toLocaleString()}.
        </p>
      </div>
    );
  }

  const canSubmit =
    password.length >= 8 &&
    firstName.trim().length > 0 &&
    lastName.trim().length > 0;

  return (
    <form
      className="rounded-md border border-border bg-card p-6 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSubmit) return;
        acceptMutation.mutate({
          token,
          password,
          profile: {
            first_name: firstName.trim(),
            last_name: lastName.trim(),
            display_name: displayName.trim() || null,
            phone: phone.trim() || null,
            job_title: jobTitle.trim() || null,
            department: department.trim() || null,
            timezone: timezone.trim() || "UTC",
            language: language.trim() || "en",
          },
        });
      }}
    >
      <div>
        <h2 className="text-lg font-semibold">Complete Admin Invitation</h2>
        {validateMutation.data && (
          <p className="text-xs text-muted-foreground">
            {validateMutation.data.email} · Expires{" "}
            {new Date(validateMutation.data.expires_at).toLocaleString()}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First name"
          required
        />
        <Input
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Last name"
          required
        />
        <Input
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Display name (optional)"
        />
        <Input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone (optional)"
        />
        <Input
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="Job title (optional)"
        />
        <Input
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Department (optional)"
        />
        <Input
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          placeholder="Timezone (e.g. Asia/Shanghai)"
        />
        <Input
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          placeholder="Language (e.g. en)"
        />
      </div>

      <Input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Create password"
        required
      />

      {acceptMutation.error && (
        <p className="text-xs text-destructive">
          {acceptMutation.error.message}
        </p>
      )}

      <Button type="submit" disabled={!canSubmit || acceptMutation.isPending}>
        {acceptMutation.isPending ? "Submitting..." : "Accept Invitation"}
      </Button>
    </form>
  );
}