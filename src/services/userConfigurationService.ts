import { type UserPermission } from "@/models/UserConfiguration.js";

export function hasPermission(
  userPermissions: UserPermission[],
  requiredPermission: UserPermission,
): boolean {
  return (
    userPermissions.includes("MANAGE_BOT") ||
    userPermissions.includes(requiredPermission)
  );
}
