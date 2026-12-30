import type { StepUpProofRequest } from "../../account-security/types/auth-security.types";

export type { StepUpProofRequest };

export type AdminUserStatus =
  | "invited"
  | "active"
  | "inactive"
  | "disabled"
  | "suspended"
  | "locked"
  | "pending_verification";


export interface AdminAccountRoleResponse {
  id: string;
  slug: string;
  name: string;
}

export interface AdminRoleResponse extends AdminAccountRoleResponse {
  description: string | null;
  is_system_role: boolean;
  permission_count: number;
}

export interface AdminRolesResponse {
  items: AdminRoleResponse[];
}

export interface AdminAccountProfileResponse {
  first_name: string | null;
  last_name: string | null;
  display_name: string | null;
  phone: string | null;
  job_title: string | null;
  department: string | null;
  timezone: string;
  language: string;
}

export interface AdminAccountSummaryResponse {
  id: string;
  email: string;
  status: AdminUserStatus;
  display_name: string | null;
  roles: AdminAccountRoleResponse[];
  last_login_at: string | null;
  created_at: string;
}

export interface AdminAccountListResponse {
  items: AdminAccountSummaryResponse[];
  total: number;
  page: number;
  page_size: number;
}

export interface AdminAccountDetailResponse {
  id: string;
  email: string;
  status: AdminUserStatus;
  email_verified_at: string | null;
  password_changed_at: string | null;
  last_login_at: string | null;
  locked_until: string | null;
  created_at: string;
  profile: AdminAccountProfileResponse | null;
  roles: AdminAccountRoleResponse[];
}

export interface DisableAdminAccountRequest {
  step_up: StepUpProofRequest;
}

export interface ChangeAdminRoleRequest {
  role_slug: string;
  step_up: StepUpProofRequest;
}

export interface AdminSessionResponse {
  id: string;
  device_name: string | null;
  device_type: string | null;
  browser: string | null;
  operating_system: string | null;
  ip_address: string | null;
  created_at: string;
  last_activity_at: string;
  expires_at: string;
  is_current: boolean;
}

export interface AdminSessionListResponse {
  sessions: AdminSessionResponse[];
}

export interface RevokedSessionsResponse {
  revoked_count: number;
}


export interface CreateInvitedAccountRequest {
  email: string;
  role_slug: string;
  step_up: StepUpProofRequest;
}

export interface CreateInvitedAccountResponse {
  admin_user_id: string;
  email: string;
  expires_at: string;
}

export interface RevokeInvitedAccountRequest {
  step_up: StepUpProofRequest;
}

