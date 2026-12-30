import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  CreateRoleRequest,
  PermissionListResponse,
  RoleDetail,
  RoleListResponse,
  SetRolePermissionsRequest,
  UpdateRoleRequest,
} from "../types/admin-roles.types";

export const adminRolesApi = {
  list: () => adminFetch<RoleListResponse>(ADMIN_ENDPOINTS.adminRoles.list),
  detail: (roleId: string) => adminFetch<RoleDetail>(ADMIN_ENDPOINTS.adminRoles.detail(roleId)),
  permissions: () => adminFetch<PermissionListResponse>(ADMIN_ENDPOINTS.adminRoles.availablePermissions),
  create: (payload: CreateRoleRequest) => adminFetch<RoleDetail>(ADMIN_ENDPOINTS.adminRoles.list, { method: "POST", body: JSON.stringify(payload) }),
  update: (roleId: string, payload: UpdateRoleRequest) => adminFetch<RoleDetail>(ADMIN_ENDPOINTS.adminRoles.detail(roleId), { method: "PATCH", body: JSON.stringify(payload) }),
  setPermissions: (roleId: string, payload: SetRolePermissionsRequest) => adminFetch<RoleDetail>(ADMIN_ENDPOINTS.adminRoles.permissions(roleId), { method: "PUT", body: JSON.stringify(payload) }),
  remove: (roleId: string, step_up: UpdateRoleRequest["step_up"]) => adminFetch<void>(ADMIN_ENDPOINTS.adminRoles.detail(roleId), { method: "DELETE", body: { step_up } }),
};
