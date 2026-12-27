import { ApiError } from "@/src/lib/api/errors/api-error";

const terminalErrors = new Set([
  "INVALID_MFA_ENROLLMENT_SESSION",
  "EXPIRED_MFA_ENROLLMENT_SESSION",
  "CONSUMED_MFA_ENROLLMENT_SESSION",
  "LOCKED_MFA_ENROLLMENT_SESSION",
  "MFA_ENROLLMENT_ACCOUNT_NOT_ELIGIBLE",
  "INVALID_PASSKEY_REGISTRATION_SESSION",
  "EXPIRED_PASSKEY_REGISTRATION_SESSION",
  "CONSUMED_PASSKEY_REGISTRATION_SESSION",
  "LOCKED_PASSKEY_REGISTRATION_SESSION",
]);

export function isEnrollmentUnavailable(error: unknown): boolean {
  return error instanceof ApiError && terminalErrors.has(error.code ?? "");
}
