import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase";
import { requireAdmin } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

// Disable Next.js caching so every request fetches fresh data from Supabase
export const dynamic = "force-dynamic";

const adminActionSchema = z.object({
  action: z.enum(["ban", "unban", "delete"]),
  targetUserId: z.string().uuid("Invalid targetUserId"),
});

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const rate = checkRateLimit(`admin:users:get:${auth.user.id}`, 60, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests" },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const supabase = createServerSupabase(); // Service role key client

    // Fetch users directly from Supabase Auth Management (secured bypass RLS).
    // Default page size is 50 — use perPage:1000 to avoid silently missing users.
    const { data: { users }, error } = await supabase.auth.admin.listUsers({ perPage: 1000 });
    if (error) throw error;

    // Fetch resume count for each user.
    const { data: resumes, error: resumesError } = await supabase
      .from("resumes")
      .select("user_id")
      .limit(10000);
    if (resumesError) console.error("Failed to fetch resumes:", resumesError);
    const resumeMap: Record<string, number> = {};
    (resumes || []).forEach((r) => {
      resumeMap[r.user_id] = (resumeMap[r.user_id] || 0) + 1;
    });

    // Fetch plans from public.users profile mapping
    const { data: profiles } = await supabase.from("users").select("id, plan");
    const planMap: Record<string, string> = {};
    (profiles || []).forEach((p) => {
      planMap[p.id] = p.plan || "free";
    });

    const formattedUsers = (users || []).map((u) => ({
      id: u.id,
      email: u.email || "No Email",
      created_at: u.created_at,
      last_sign_in_at: u.last_sign_in_at || null,
      banned_until: u.banned_until || null,
      plan: planMap[u.id] || "free",
      resumeCount: resumeMap[u.id] || 0,
    }));

    return NextResponse.json({ users: formattedUsers });
  } catch (err: any) {
    console.error("API Get users error:", err);
    return NextResponse.json({ error: err.message || "Failed to load users" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const rate = checkRateLimit(`admin:users:post:${auth.user.id}`, 30, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests" },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const parsed = adminActionSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request payload", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { action, targetUserId } = parsed.data;
    const supabase = createServerSupabase();

    if (action === "ban") {
      const { error } = await supabase.auth.admin.updateUserById(targetUserId, { ban_duration: "87600h" });
      if (error) throw error;

      await supabase.from("activities").insert({
        user_id: auth.user.id,
        action: "Banned User",
        details: { targetUserId },
      });

      return NextResponse.json({ success: true, message: "User banned successfully" });
    }

    if (action === "unban") {
      const { error } = await supabase.auth.admin.updateUserById(targetUserId, { ban_duration: "none" });
      if (error) throw error;

      await supabase.from("activities").insert({
        user_id: auth.user.id,
        action: "Unbanned User",
        details: { targetUserId },
      });

      return NextResponse.json({ success: true, message: "User unbanned successfully" });
    }

    if (action === "delete") {
      const { error } = await supabase.auth.admin.deleteUser(targetUserId);
      if (error) throw error;

      await supabase.from("activities").insert({
        user_id: auth.user.id,
        action: "Deleted User",
        details: { targetUserId },
      });

      return NextResponse.json({ success: true, message: "User deleted successfully" });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error: any) {
    console.error("Admin user action error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
