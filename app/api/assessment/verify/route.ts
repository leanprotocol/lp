export const runtime = "nodejs";

/* Verifies a Rs 1,699 assessment payment from /assessment and tells TeleCRM,
   as a coach call payment (lib/assessment-crm.ts lists the fields). The lead
   already exists: /api/assessment/lead created it when the form was sent, and
   every update finds it by phone number. It does NOT send `source`, so the
   lead keeps the attribution it arrived with.

   TeleCRM trouble never blocks the buyer: the payment is real once the
   signature and order checks pass, so the confirmation is shown regardless and
   any CRM miss is logged. The Razorpay webhook repeats the field update as a
   safety net. Failed attempts are not written to the CRM. Modelled on api/users/coach-verify. */

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { fetchAssessmentOrder, markAssessmentPaid } from "@/lib/assessment-crm";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const orderId = String(body.razorpayOrderId || "");
    const paymentId = String(body.razorpayPaymentId || "");
    const signature = String(body.razorpaySignature || "");

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json({ error: "Missing payment verification fields" }, { status: 400 });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!process.env.RAZORPAY_KEY_ID || !keySecret) {
      return NextResponse.json({ error: "Payment gateway not configured" }, { status: 500 });
    }

    const expected = crypto.createHmac("sha256", keySecret).update(`${orderId}|${paymentId}`).digest("hex");
    const a = Buffer.from(expected);
    const b = Buffer.from(signature);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }

    /* The signature proves Razorpay took this payment against this order. It
       does not prove the order was for this product, so read the order back:
       amount and source were set on the server in /order. */
    const order = await fetchAssessmentOrder(orderId);
    if (!order) {
      return NextResponse.json({ error: "This payment does not match an assessment booking" }, { status: 400 });
    }

    await markAssessmentPaid({ phone10: order.phone10, orderId, paymentId, withActivity: true });

    return NextResponse.json({ success: true, paymentId });
  } catch (error) {
    console.error("[Assessment Verify] error:", error);
    return NextResponse.json({ error: "Could not verify payment" }, { status: 500 });
  }
}
