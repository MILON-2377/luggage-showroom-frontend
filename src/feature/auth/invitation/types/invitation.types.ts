export interface ValidateInvitationRequest {
  token: string;
}

export interface ValidateInvitationResponse {
  valid?: boolean;
  email: string;
  expires_at: string;
}

export interface AcceptInvitationProfileInput {
  first_name: string;
  last_name: string;
  display_name?: string | null;
  phone?: string | null;
  job_title?: string | null;
  department?: string | null;
  timezone: string;
  language: string;
}

export interface AcceptInvitationRequest {
  token: string;
  password: string;
  profile: AcceptInvitationProfileInput;
}

export interface AcceptInvitationResponse {
  enrollment_token: string;
  enrollment_expires_at: string;
}
