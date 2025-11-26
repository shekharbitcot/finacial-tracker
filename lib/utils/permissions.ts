import { ROLE_PERMISSIONS, ROLE_HIERARCHY, type Role, type Permission } from "@/lib/constants/permissions"

export function hasPermission(userRole: Role, permission: Permission): boolean {
  const rolePermissions = ROLE_PERMISSIONS[userRole]
  return rolePermissions.includes(permission)
}

export function hasMinimumRole(userRole: Role, minimumRole: Role): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[minimumRole]
}

export function canManageUser(managerRole: Role, targetRole: Role): boolean {
  // Owners can manage everyone except other owners
  if (managerRole === "owner") {
    return targetRole !== "owner"
  }

  // Admins can manage members and viewers
  if (managerRole === "admin") {
    return targetRole === "member" || targetRole === "viewer"
  }

  // Members and viewers cannot manage anyone
  return false
}
