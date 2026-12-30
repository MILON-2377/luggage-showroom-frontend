// src/feature/dashboard/account-security/index.ts
export { authSecurityApi } from "./api/auth-security.api";
export { stepUpApi } from "./api/step-up.api";

export {
  ChangePasswordCard,
  ForgotPasswordCard,
  VerifyResetTokenCard,
  ResetPasswordFlowCard,
  PasswordRecoveryWizard,
} from "./components";

export { AccountSecurityHeader } from "./components/AccountSecurityHeader";
export { RecoveryCodesCard } from "./components/RecoveryCodesCard";
export { SessionManagementCard } from "./components/SessionManagementCard";
export { TotpManagementCard } from "./components/TotpManagementCard";
export { AccountSecurityOverviewRail } from "./components/AccountSecurityOverviewRail";

export {
  AddPasskeyCard,
  PasskeyCard,
  PasskeyItemRow,
  PasskeyListCard,
} from "./components/passkeys";

export {
  useStepUpOptionsMutation,
  usePasswordResetStepUpOptionsMutation,
  useForgotPasswordMutation,
  useVerifyPasswordResetMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} from "./hooks/useAuthSecurityMutations";
export { useRecoveryStepUpOptionsMutation } from "./hooks/useStepUpMutations";
export { useStepUpVerification } from "./hooks/useStepUpVerification";
export {
  useAddPasskeyMutation,
  usePasskeysQuery,
  useRenamePasskeyMutation,
  useRevokePasskeyMutation,
} from "./hooks";

export type {
  StepUpAction,
  StepUpOptionsRequest,
  StepUpRecoveryOptionsRequest,
  StepUpOptionsResponse,
  StepUpProofRequest,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  VerifyPasswordResetRequest,
  VerifyPasswordResetResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
} from "./types/auth-security.types";
