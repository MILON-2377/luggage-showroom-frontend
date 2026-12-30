export type PermissionItem = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  resource: string;
  action: string;
};

export type RoleListItem = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  is_system_role: boolean;
  permission_count: number;
};

export type RoleDetail = Omit<RoleListItem, "permission_count"> & {
  permissions: PermissionItem[];
};

export type RoleListResponse = { items: RoleListItem[] };
export type PermissionListResponse = { items: PermissionItem[] };

export type CreateRoleRequest = {
  name: string;
  slug: string;
  description?: string | null;
  step_up: { challenge_token: string; credential: Record<string, unknown> };
};

export type UpdateRoleRequest = {
  name: string;
  slug: string;
  description: string | null;
  step_up: { challenge_token: string; credential: Record<string, unknown> };
};

export type SetRolePermissionsRequest = {
  permission_codes: string[];
  step_up: { challenge_token: string; credential: Record<string, unknown> };
};
