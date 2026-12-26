export type StepUpAction =
    | "change_password"
    | "reset_password"
    | "create_admin_account"
    | "revoke_invitation"
    | "change_admin_role"
    | "disable_admin_account"
    | "add_passkey"
    | "revoke_passkey"
    | "regenerate_recovery_codes";

export interface StepUpOptionsRequest {
    action: Exclude<StepUpAction, "reset_password">;
}

export interface StepUpRecoveryOptionsRequest {
    recovery_token: string;
}

export interface StepUpOptionsResponse {
    challenge_token: string;
    public_key: Record<string, unknown>;
    expires_at: string;
}

export interface StepUpProofRequest {
  challenge_token: string;
  credential: Record<string, unknown>;
}


export interface ForgotPasswordRequest {
    email: string;
}

export interface ForgotPasswordResponse {
    message: string;
}

export interface VerifyPasswordResetRequest {
    token: string;
}

export interface VerifyPasswordResetResponse {
    recovery_token: string;
}

export interface ResetPasswordRequest {
    recovery_token: string;
    new_password: string;
    step_up: StepUpProofRequest;
}

export interface ResetPasswordResponse {
    message: string;
}

export interface ChangePasswordRequest {
    current_password: string;
    new_password: string;
    step_up: StepUpProofRequest;
}

export interface ChangePasswordResponse {
    message: string;
}


export type PasskeyRequiredProof = "step_up" | "password_totp";

export interface PasskeyCredentialItem {
    id: string;
    name: string | null;
    transports: string[] | null;
    backup_eligible: boolean;
    backup_state: boolean;
    created_at: string;
    last_used_at: string | null;
}

export interface PasskeyCredentialListResponse {
    items: PasskeyCredentialItem[];
}

export interface PasskeyRegistrationOptionsResponse {
    registration_token: string;
    public_key: Record<string, unknown>;
    expires_at: string;
    required_proof: PasskeyRequiredProof;
}

export interface AddPasskeyRequest {
    registration_token: string;
    credential: Record<string, unknown>;
    credential_name?: string;
    step_up?: StepUpProofRequest;
    current_password?: string;
    totp_code?: string;
}

export interface AddPasskeyResponse {
    credential_id: string;
    credential_name: string | null;
}

export interface RenamePasskeyRequest {
    name: string;
}

export interface RevokePasskeyRequest {
    step_up: StepUpProofRequest;
}

export interface RevokePasskeyResponse {
    message: string;
}
