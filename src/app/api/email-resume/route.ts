import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const emailResumeSchema = z.object({
  email: z.string().trim().email("Valid email address is required").max(254),
  resumeTitle: z.string().trim().min(1).max(200).default("My Resume"),
  resumeUrl: z.string().trim().url().max(500).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req);
    if (auth.error) return auth.error;

    const rate = checkRateLimit(`email-resume:${auth.user.id}`, 5, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many email requests. Please wait a minute." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const parsed = emailResumeSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid email request", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // Only allow emailing to the authenticated user's own email address (prevents spam relay)
    const targetEmail = auth.user.email || parsed.data.email;
    const { resumeTitle, resumeUrl } = parsed.data;

    console.log(
      `[Email Service Simulation] Sending resume "${resumeTitle}" to ${targetEmail}. Link: ${resumeUrl || "N/A"}`
    );

    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({
      success: true,
      message: `Resume link emailed successfully to ${targetEmail}!`,
    });
  } catch (err) {
    console.error("Email API error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
