"use client";

import { useEffect, useState, type FormEvent } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";

import {
  useAcceptInvitationMutation,
  useValidateInvitationQuery,
} from "../hooks/useInvitationFlow";
import { InvitationMfaEnrollment } from "./InvitationMfaEnrollment";

function readAndClearInvitationToken(): string | null {
  const url = new URL(window.location.href);
  const token = new URLSearchParams(url.hash.slice(1)).get("token")?.trim();

  window.history.replaceState(
    window.history.state,
    "",
    `${url.pathname}${url.search}`,
  );

  return token || null;
}

function isValidTimeZone(value: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value }).format();
    return true;
  } catch {
    return false;
  }
}

function isValidLanguageTag(value: string): boolean {
  try {
    return Intl.getCanonicalLocales(value).length === 1;
  } catch {
    return false;
  }
}

function isExpired(expiresAt: string): boolean {
  const expirationTime = Date.parse(expiresAt);
  return Number.isNaN(expirationTime) || expirationTime <= Date.now();
}

export function InvitationAcceptForm() {
  const acceptMutation = useAcceptInvitationMutation();

  const [invitationToken, setInvitationToken] = useState<string | null>(null);
  const [tokenRead, setTokenRead] = useState(false);
  const [enrollmentToken, setEnrollmentToken] = useState<string | null>(null);
  const validationQuery = useValidateInvitationQuery(invitationToken);

  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [timezone, setTimezone] = useState("Asia/Shanghai");
  const [language, setLanguage] = useState("en");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const token = readAndClearInvitationToken();
      setInvitationToken(token);
      setTokenRead(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const validation = validationQuery.data;
    if (
      !invitationToken ||
      !validation ||
      validation.valid === false ||
      !validation.email.trim() ||
      isExpired(validation.expires_at)
    ) {
      setFormError("This invitation is no longer valid. Request a new link.");
      return;
    }
    if (password.length < 12 || password.length > 128) {
      setFormError("Password must be between 12 and 128 characters.");
      return;
    }
    if (
      firstName.trim().length < 1 ||
      firstName.trim().length > 100 ||
      lastName.trim().length < 1 ||
      lastName.trim().length > 100
    ) {
      setFormError("First and last name must each be 1–100 characters.");
      return;
    }
    if (displayName.trim().length > 150 || jobTitle.trim().length > 150) {
      setFormError("Display name and job title must be 150 characters or less.");
      return;
    }
    if (department.trim().length > 100) {
      setFormError("Department must be 100 characters or less.");
      return;
    }
    if (phone.trim() && !/^\+[1-9]\d{1,14}$/.test(phone.trim())) {
      setFormError("Enter a phone number in E.164 format, such as +14155550123.");
      return;
    }
    if (!isValidTimeZone(timezone.trim())) {
      setFormError("Enter a valid IANA time zone, such as Asia/Shanghai.");
      return;
    }
    if (!isValidLanguageTag(language.trim())) {
      setFormError("Enter a valid language tag, such as en or zh-CN.");
      return;
    }

    try {
      const response = await acceptMutation.mutateAsync({
        token: invitationToken,
        password,
        profile: {
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          display_name: displayName.trim() || null,
          phone: phone.trim() || null,
          job_title: jobTitle.trim() || null,
          department: department.trim() || null,
          timezone: timezone.trim(),
          language: Intl.getCanonicalLocales(language.trim())[0],
        },
      });

      acceptMutation.reset();
      setPassword("");
      setInvitationToken(null);
      setEnrollmentToken(response.enrollment_token);
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to accept the invitation. Please try again.",
      );
    }
  }

  if (enrollmentToken) {
    return <InvitationMfaEnrollment enrollmentToken={enrollmentToken} />;
  }

  if (!tokenRead || (invitationToken && validationQuery.isPending)) {
    return (
      <div
        className="rounded-md border border-border p-6 text-sm text-muted-foreground"
        role="status"
      >
        Validating invitation…
      </div>
    );
  }

  const validation = validationQuery.data;
  const invalidMessage = !invitationToken
    ? "This invitation link is missing its token."
    : validationQuery.error?.message ??
      (!validation ||
      validation.valid === false ||
      !validation.email.trim() ||
      isExpired(validation.expires_at)
        ? "This invitation is invalid or has expired."
        : "");

  if (invalidMessage) {
    return (
      <Alert variant="destructive" role="alert">
        <AlertTitle>Invitation unavailable</AlertTitle>
        <AlertDescription>{invalidMessage}</AlertDescription>
      </Alert>
    );
  }

  if (!validation) return null;

  return (
    <form
      className="space-y-5 rounded-md border border-border bg-card p-6"
      onSubmit={handleSubmit}
      noValidate
    >
      <header className="space-y-1">
        <h2 className="text-lg font-semibold">Complete your admin account</h2>
        <p className="text-sm text-muted-foreground">
          Invitation for {validation.email}. Expires{" "}
          {new Date(validation.expires_at).toLocaleString()}.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="invitation-first-name">First name</Label>
          <Input
            id="invitation-first-name"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            maxLength={100}
            autoComplete="given-name"
            required
            disabled={acceptMutation.isPending}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="invitation-last-name">Last name</Label>
          <Input
            id="invitation-last-name"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            maxLength={100}
            autoComplete="family-name"
            required
            disabled={acceptMutation.isPending}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="invitation-display-name">Display name</Label>
          <Input
            id="invitation-display-name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            maxLength={150}
            autoComplete="nickname"
            disabled={acceptMutation.isPending}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="invitation-phone">Phone (optional)</Label>
          <Input
            id="invitation-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            maxLength={16}
            autoComplete="tel"
            placeholder="+14155550123"
            disabled={acceptMutation.isPending}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="invitation-job-title">Job title</Label>
          <Input
            id="invitation-job-title"
            value={jobTitle}
            onChange={(event) => setJobTitle(event.target.value)}
            maxLength={150}
            autoComplete="organization-title"
            disabled={acceptMutation.isPending}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="invitation-department">Department</Label>
          <Input
            id="invitation-department"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            maxLength={100}
            autoComplete="organization"
            disabled={acceptMutation.isPending}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="invitation-timezone">Time zone</Label>
          <Input
            id="invitation-timezone"
            value={timezone}
            onChange={(event) => setTimezone(event.target.value)}
            maxLength={100}
            autoComplete="off"
            disabled={acceptMutation.isPending}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="invitation-language">Language tag</Label>
          <Input
            id="invitation-language"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            maxLength={35}
            autoComplete="language"
            disabled={acceptMutation.isPending}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="invitation-password">Password</Label>
        <Input
          id="invitation-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={12}
          maxLength={128}
          autoComplete="new-password"
          required
          disabled={acceptMutation.isPending}
        />
        <p className="text-xs text-muted-foreground">
          Use 12–128 characters.
        </p>
      </div>

      {formError && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" disabled={acceptMutation.isPending}>
        {acceptMutation.isPending ? "Accepting invitation…" : "Accept invitation"}
      </Button>
    </form>
  );
}
