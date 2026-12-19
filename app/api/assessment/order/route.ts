export const runtime = "nodejs";

/* Creates the Razorpay order for the Rs 1,699 medical assessment on
   /assessment. The amount comes from content/assessment.ts and is set here, on
   the server - nothing the browser sends can change it. The name and phone go
   into the order notes, so /verify, /failed and the webhook read the phone
   from Razorpay, not from the browser. Modelled on api/users/coach-order. */

import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { ASSESSMENT_AMOUNT_INR, ASSESSMENT_ORDER_SOURCE } from "@/content/assessment";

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
      amount: ASSESSMENT_AMOUNT_INR * 100,
      currency: "INR",
      receipt: `as_${Date.now()}`,
      notes: { source: ASSESSMENT_ORDER_SOURCE, name, phone },
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: ASSESSMENT_AMOUNT_INR,
      currency: "INR",
      keyId,
    });
  } catch (error) {
    console.error("[Assessment Order] create-order error:", error);
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 500 });
  }
}
