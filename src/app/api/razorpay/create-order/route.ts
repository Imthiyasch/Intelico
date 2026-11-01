import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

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

export async function POST(req: NextRequest) {
  try {
    const { planId } = await req.json();

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json({ error: "Razorpay not configured" }, { status: 503 });
    }

    const razorpay = getRazorpay();
    const razorpayPlanId = PLAN_IDS[planId];
    if (!razorpayPlanId) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    // Amounts in paise (INR): 1 Month = ₹499 (49900 paise), 3 Months = ₹699 (69900 paise)
    const amounts: Record<string, number> = {
      "1-month": 49900,
      "3-months": 69900,
      starter: 49900,
      popular: 69900,
      "best-value": 69900,
    };
    const order = await razorpay.orders.create({
      amount: amounts[planId],
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: { planId },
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
