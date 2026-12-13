import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const TEMPLATE_IDS = [
  "classic",
  "modern",
  "minimal",
  "bold",
  "executive",
  "sapphire",
  "elegant",
] as const;

const createResumeSchema = z.object({
  title: z.string().trim().min(1).max(200).default("My Resume"),
  content_json: z.record(z.string(), z.unknown()).default({}),
  template_id: z.enum(TEMPLATE_IDS).default("modern"),
  is_public: z.boolean().optional(),
});

// GET /api/resumes — list user resumes
export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if (auth.error) return auth.error;

  const rate = checkRateLimit(`resumes:get:${auth.user.id}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", auth.user.id)
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ resumes: data });
}

// POST /api/resumes — create a resume
export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if (auth.error) return auth.error;

  const rate = checkRateLimit(`resumes:post:${auth.user.id}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const parsed = createResumeSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid resume payload", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { title, content_json, template_id, is_public } = parsed.data;
  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from("resumes")
    .insert({
      user_id: auth.user.id,
      title,
      content_json,
      template_id,
      ...(typeof is_public === "boolean" ? { is_public } : {}),
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ resume: data }, { status: 201 });
}
