import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const uuidSchema = z.string().uuid();

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`share-resume:${ip}`, 30, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests" },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const { id } = await params;
    if (!uuidSchema.safeParse(id).success) {
      return NextResponse.json({ error: "Invalid resume ID" }, { status: 400 });
    }

    const supabase = createServerSupabase();
    // Only return resumes explicitly marked as public by their owner
    const { data, error } = await supabase
      .from("resumes")
      .select("title, content_json, template_id")
      .eq("id", id)
      .eq("is_public", true)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "Resume not found or not shared publicly" }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Share resume fetch error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
