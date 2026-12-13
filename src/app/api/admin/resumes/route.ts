import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase";
import { requireAdmin } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const uuidSchema = z.string().uuid();

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const rate = checkRateLimit(`admin:resumes:get:${auth.user.id}`, 60, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests" },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const userIdParam = req.nextUrl.searchParams.get("userId");
    const parsedId = uuidSchema.safeParse(userIdParam);
    if (!parsedId.success) {
      return NextResponse.json({ error: "Invalid or missing userId parameter" }, { status: 400 });
    }

    const supabase = createServerSupabase();
    const { data: resumes, error } = await supabase
      .from("resumes")
      .select("id, title, template_id, content_json, created_at, updated_at")
      .eq("user_id", parsedId.data)
      .order("updated_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ resumes: resumes || [] });
  } catch (err: any) {
    console.error("Admin get resumes error:", err);
    return NextResponse.json({ error: err.message || "Failed to load resumes" }, { status: 500 });
  }
}
