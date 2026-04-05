import { NextRequest } from "next/server";
import connectToDatabase from "@/lib/db";
import { AuthenticatedUser } from "./with-auth";

/**
 * Ensures DB connection is established and returns the orgId for query scoping.
 * Use this in every API handler that needs tenant-scoped data.
 *
 * Usage:
 *   const orgId = await withOrg(user);
 *   const programs = await Program.find({ orgId });
 */
export async function withOrg(user: AuthenticatedUser): Promise<string> {
  await connectToDatabase();
  return user.orgId;
}

/**
 * Helper to add orgId filter to any Mongoose query object
 */
export function scopeToOrg<T extends Record<string, unknown>>(
  query: T,
  orgId: string
): T & { orgId: string } {
  return { ...query, orgId };
}
