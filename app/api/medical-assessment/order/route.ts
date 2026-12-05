export const runtime = "nodejs";

/* Creates the Razorpay order for the New Year Starter Pack sold on
   /medical-assessment/thankyou (home blood test + doctor + dietitian).
   The amount comes from content/medical-assessment.ts and is set here, on the
   server - nothing the browser sends can change it.
   Modelled on api/users/coach-order, kept separate so either funnel can change
   without touching the other. */

import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { OFFER_AMOUNT_INR, OFFER_ORDER_SOURCE } from "../../../../content/medical-assessment";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as { name?: string; phone?: string };
    const name = String(body.name || "").trim().slice(0, 100);
    const phone = String(body.phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json({ error: "A valid 10-digit mobile number is required" }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json({ error: "Payment gateway not configured" }, { status: 500 });
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = await razorpay.orders.create({
      amount: OFFER_AMOUNT_INR * 100,
      currency: "INR",
      receipt: `ma_${Date.now()}`,
      notes: { source: OFFER_ORDER_SOURCE, name, phone },
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: OFFER_AMOUNT_INR,
      currency: "INR",
      keyId,
    });
  } catch (error) {
    console.error("[Medical Assessment] create-order error:", error);
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 500 });
  }
}
