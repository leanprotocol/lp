export const runtime = "nodejs";

/* Verifies a quiz-funnel payment and marks the lead Paid in TeleCRM.
 *
 * The lead already exists: /api/course-quiz/lead created it when the form
 * was submitted. This updates it by phone number, which is also the number
 * the app unlocks the course for.
 *
 * The signature alone proves Razorpay took this payment against this order.
 * It does not prove the order was for this product, so the order is read
 * back and both the amount and the source are checked. Amount and phone come
 * from the order, never from the browser.
 *
 * The TeleCRM update lives in lib/rs49-crm.ts, shared with the Razorpay
 * webhook, which marks the lead paid when this route never runs (UPI approved
 * after Checkout timed out, or the tab closed while the buyer was paying).
 */

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { fetchRs49Order, markRs49Paid } from "@/lib/rs49-crm";

export async function POST(request: NextRequest) {
  try {
    const b = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const orderId = String(b.razorpayOrderId || "");
    const paymentId = String(b.razorpayPaymentId || "");
    const signature = String(b.razorpaySignature || "");
    if (!orderId || !paymentId || !signature) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json({ error: "Payment gateway not configured" }, { status: 500 });
    }

    const expected = crypto.createHmac("sha256", keySecret).update(`${orderId}|${paymentId}`).digest("hex");
    const x = Buffer.from(expected);
    const y = Buffer.from(signature);
    if (x.length !== y.length || !crypto.timingSafeEqual(x, y)) {
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }

    const order = await fetchRs49Order(orderId);
    if (!order || order.product !== "quiz") {
      return NextResponse.json({ error: "This payment does not match the quiz offer" }, { status: 400 });
    }

    /* The payment is real once the signature and order check pass, so the
       buyer is shown the confirmation regardless; a TeleCRM miss is logged. */
    if (order.phone10) await markRs49Paid(order, paymentId, { paidAt: Date.now(), withActivity: false });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[course-quiz verify] error:", error);
    return NextResponse.json({ error: "Could not confirm the payment" }, { status: 500 });
  }
}
