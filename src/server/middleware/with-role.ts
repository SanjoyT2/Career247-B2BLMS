import { Role } from "@/types";
import { ForbiddenError } from "@/lib/errors";
import { AuthenticatedUser } from "./with-auth";

// Role hierarchy — higher index = more permissions
const ROLE_HIERARCHY: Record<string, number> = {
  [Role.PARTICIPANT]: 0,
  [Role.INSTRUCTOR]: 1,
  [Role.MANAGER]: 1,
  [Role.ORG_ADMIN]: 2,
  [Role.SUPER_ADMIN]: 3,
};

/**
 * Check if the user has one of the allowed roles.
 * Throws ForbiddenError if not.
 *
 * Usage:
 *   checkRole(user, [Role.ORG_ADMIN, Role.INSTRUCTOR]);
 */
export function checkRole(
  user: AuthenticatedUser,
  allowedRoles: string[]
): void {
  // Super admin can do anything
  if (user.role === Role.SUPER_ADMIN) {
    return;
  }

  if (!allowedRoles.includes(user.role)) {
    throw new ForbiddenError(
      "You do not have permission to perform this action"
    );
  }
}

/**
 * Check if the user's role is at least the minimum required level.
 * Uses the role hierarchy for comparison.
 *
 * Usage:
 *   checkMinRole(user, Role.INSTRUCTOR); // Allows instructor, org_admin, super_admin
 */
export function checkMinRole(
  user: AuthenticatedUser,
  minRole: string
): void {
  const userLevel = ROLE_HIERARCHY[user.role] ?? -1;
  const requiredLevel = ROLE_HIERARCHY[minRole] ?? 999;

  if (userLevel < requiredLevel) {
    throw new ForbiddenError(
      "You do not have permission to perform this action"
    );
  }
}
