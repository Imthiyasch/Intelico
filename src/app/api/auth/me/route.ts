import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser, isAdminEmail } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = await getAuthenticatedUser(req);
  if (!user) {
    return NextResponse.json({ authenticated: false, isAdmin: false });
  }

  return NextResponse.json({
    authenticated: true,
    isAdmin: isAdminEmail(user.email),
    email: user.email,
  });
}
