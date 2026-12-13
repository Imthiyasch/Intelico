import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { z } from "zod";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error("Razorpay credentials missing");
  }
  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

const PLAN_IDS: Record<string, string> = {
  "1-month": "plan_1month",
  "3-months": "plan_3months",
  starter: "plan_1month",
  popular: "plan_3months",
  "best-value": "plan_3months",
};

// Amounts in paise (INR): 1 Month = ₹499 (49900 paise), 3 Months = ₹699 (69900 paise)
const AMOUNTS: Record<string, number> = {
  "1-month": 49900,
  "3-months": 69900,
  starter: 49900,
  popular: 69900,
  "best-value": 69900,
};

const createOrderSchema = z.object({
  planId: z.enum(["1-month", "3-months", "starter", "popular", "best-value"]),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req);
    if (auth.error) return auth.error;

    const rate = checkRateLimit(`razorpay:create-order:${auth.user.id}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many checkout attempts. Please wait a moment." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const parsed = createOrderSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const { planId } = parsed.data;

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json({ error: "Razorpay not configured" }, { status: 503 });
    }

    const razorpayPlanId = PLAN_IDS[planId];
    const amount = AMOUNTS[planId];
    if (!razorpayPlanId || !amount) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        planId,
        userId: auth.user.id,
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error("Razorpay error:", err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
