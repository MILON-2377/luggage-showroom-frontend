export type AuthUserProfile = {
  first_name: string | null;
  last_name: string | null;
  display_name: string | null;
  timezone: string;
  language: string;
};

export type AdminRoleType = "super_admin" | "admin" | "staff";

export type AuthUser = {
  id: string;
  email: string;
  status: string;
  email_verified_at: string | null;
  last_login_at: string | null;
  profile: AuthUserProfile | null;
  roles: AdminRoleType[];
  permissions: string[];
};
