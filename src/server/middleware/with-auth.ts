import { auth } from "@/lib/auth-options";
import { NextRequest } from "next/server";
import { UnauthorizedError, handleApiError } from "@/lib/errors";

export interface AuthenticatedUser {
  id: string;
  email: string;
  orgId: string;
  role: string;
  firstName: string;
  lastName: string;
}

export type AuthenticatedHandler = (
  req: NextRequest,
  context: { params: Promise<Record<string, string>> },
  user: AuthenticatedUser
) => Promise<Response>;

/**
 * Wraps an API route handler to require authentication.
 * Injects the authenticated user into the handler.
 */
export function withAuth(handler: AuthenticatedHandler) {
  return async (
    req: NextRequest,
    context: { params: Promise<Record<string, string>> }
  ) => {
    try {
      const session = await auth();

      if (!session?.user) {
        throw new UnauthorizedError("Please sign in to access this resource");
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sessionUser = session.user as any;

      const user: AuthenticatedUser = {
        id: sessionUser.id || "",
        email: sessionUser.email || "",
        orgId: sessionUser.orgId || "",
        role: sessionUser.role || "",
        firstName: sessionUser.firstName || "",
        lastName: sessionUser.lastName || "",
      };

      return handler(req, context, user);
    } catch (error) {
      return handleApiError(error);
    }
  };
}
