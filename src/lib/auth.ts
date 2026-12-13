import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/auth-helpers-nextjs";
import type { User } from "@supabase/supabase-js";
import { createServerSupabase } from "@/lib/supabase";

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const adminEmails = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return adminEmails.includes(email.trim().toLowerCase());
}

/**
 * Resolves the authenticated Supabase user from either:
 * 1. `Authorization: Bearer <access_token>` header
 * 2. Supabase auth cookies (`createServerClient`) or legacy `sb-access-token` cookie
 */
export async function getAuthenticatedUser(req: NextRequest): Promise<User | null> {
  const supabaseAdmin = createServerSupabase();

  // 1. Check Authorization Bearer header
  const authHeader = req.headers.get("Authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token) {
      const { data, error } = await supabaseAdmin.auth.getUser(token);
      if (!error && data.user) {
        return data.user;
      }
    }
  }

  // 2. Check Supabase SSR cookies
  try {
    const cookieStore = await cookies();

    // Legacy sb-access-token cookie fallback
    const legacyToken = cookieStore.get("sb-access-token")?.value;
    if (legacyToken) {
      const { data, error } = await supabaseAdmin.auth.getUser(legacyToken);
      if (!error && data.user) {
        return data.user;
      }
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (supabaseUrl && supabaseAnonKey) {
      const supabaseServer = createServerClient(supabaseUrl, supabaseAnonKey, {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll() {
            // Read-only in API route auth checks
          },
        },
      });
      const { data, error } = await supabaseServer.auth.getUser();
      if (!error && data.user) {
        return data.user;
      }
    }
  } catch {
    // Ignore cookie read errors outside request context
  }

  return null;
}

export async function requireAuth(
  req: NextRequest
): Promise<{ user: User; error?: never } | { user?: never; error: NextResponse }> {
  const user = await getAuthenticatedUser(req);
  if (!user) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { user };
}

export async function requireAdmin(
  req: NextRequest
): Promise<{ user: User; error?: never } | { user?: never; error: NextResponse }> {
  const auth = await requireAuth(req);
  if (auth.error) return auth;

  if (!isAdminEmail(auth.user.email)) {
    return {
      error: NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 }),
    };
  }
  return { user: auth.user };
}
