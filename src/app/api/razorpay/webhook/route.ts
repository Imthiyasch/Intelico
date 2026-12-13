import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase";

const uuidSchema = z.string().uuid();
const validPlans = new Set(["1-month", "3-months", "starter", "popular", "best-value"]);

function verifySignature(body: string, signature: string | null, secret: string): boolean {
  if (!signature || !secret) return false;
  const expected = crypto.createHmac("sha256", secret).update(body).digest("hex");
  const sigBuf = Buffer.from(signature, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!secret) {
      console.error("RAZORPAY_WEBHOOK_SECRET is not configured");
      return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
    }

    const body = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    if (!verifySignature(body, signature, secret)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event = JSON.parse(body);
    const supabase = createServerSupabase();

    if (event.event === "payment.captured") {
      const payment = event.payload?.payment?.entity;
      const planId = payment?.notes?.planId;
      const userId = payment?.notes?.userId;

      if (
        typeof planId === "string" &&
        validPlans.has(planId) &&
        uuidSchema.safeParse(userId).success
      ) {
        const expiresAt = new Date();
        if (planId === "1-month" || planId === "starter") {
          expiresAt.setMonth(expiresAt.getMonth() + 1);
        } else {
          expiresAt.setMonth(expiresAt.getMonth() + 3);
        }

        await supabase.from("subscriptions").upsert({
          user_id: userId,
          plan: planId,
          razorpay_payment_id: payment.id,
          status: "active",
          expires_at: expiresAt.toISOString(),
        });

        await supabase.from("users").upsert({ id: userId, plan: planId });
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
