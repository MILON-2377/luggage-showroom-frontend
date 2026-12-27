import { ADMIN_ENDPOINTS } from "../client/endpoints";

const { auth } = ADMIN_ENDPOINTS;
const enrollmentPaths = new Set<string>([
  auth.initialMfaSetup,
  auth.resendInitialMfaSetup,
  auth.totpEnroll,
  auth.totpVerify,
  auth.passkeyRegistrationOptions,
  auth.passkeyRegistrationVerify,
]);

// Enrollment uses a one-time token. A 401 must never replay the submission.
export function isMfaEnrollmentPath(path: string): boolean {
  return enrollmentPaths.has(path.replace(/\/+$/, ""));
}
