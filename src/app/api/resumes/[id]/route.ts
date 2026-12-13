import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const uuidSchema = z.string().uuid();

const TEMPLATE_IDS = [
  "classic",
  "modern",
  "minimal",
  "bold",
  "executive",
  "sapphire",
  "elegant",
] as const;

// Strictly whitelist fields a user is allowed to update (prevents mass assignment)
const updateResumeSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    content_json: z.record(z.string(), z.unknown()).optional(),
    template_id: z.enum(TEMPLATE_IDS).optional(),
    is_public: z.boolean().optional(),
  })
  .strict();

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid resume ID" }, { status: 400 });
  }

  const auth = await requireAuth(req);
  if (auth.error) return auth.error;

  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", id)
    .eq("user_id", auth.user.id)
    .single();
  if (error) return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  return NextResponse.json({ resume: data });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid resume ID" }, { status: 400 });
  }

  const auth = await requireAuth(req);
  if (auth.error) return auth.error;

  const rate = checkRateLimit(`resumes:put:${auth.user.id}`, 40, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const parsed = updateResumeSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid update payload", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  if (Object.keys(parsed.data).length === 0) {
    return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
  }

  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from("resumes")
    .update(parsed.data)
    .eq("id", id)
    .eq("user_id", auth.user.id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ resume: data });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid resume ID" }, { status: 400 });
  }

  const auth = await requireAuth(req);
  if (auth.error) return auth.error;

  const supabase = createServerSupabase();
  const { error } = await supabase
    .from("resumes")
    .delete()
    .eq("id", id)
    .eq("user_id", auth.user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
