export const runtime = "nodejs";

/* Verifies a senior-health-coach payment and tells TeleCRM, so callers can
   see who has paid. The lead already exists - /api/users/lead created it at
   the form - and both updates below find it by phone number.

   1. Lead fields (Async API, autoupdatelead): coach_call_payment = "Paid",
      coach_call_amount, coach_call_paid_on, razorpay_payment_id. Callers see
      them on the lead and can filter by them. The API names were created in
      TeleCRM under Settings -> Lead Fields; a misspelt name is dropped by
      TeleCRM without an error.
   2. A PAYMENT activity on the lead's timeline (Sync API), next to calls and
      notes. A payment ID is logged once per server instance, so a retried
      verify does not add a second activity.

   It does NOT change the lead's pipeline status, and does NOT send `source`
   (which would overwrite the questionnaire attribution).

   The TeleCRM calls live in lib/rs49-crm.ts, shared with the Razorpay
   webhook, which marks the lead paid when this route never runs (UPI approved
   after Checkout timed out, or the tab closed while the buyer was paying).

   TeleCRM trouble never blocks the buyer: the payment is real once the
   signature and order check pass, so the confirmation is shown regardless and
   any CRM miss is logged. Razorpay keeps the payment either way. */

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { fetchRs49Order, markRs49Paid } from "@/lib/rs49-crm";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const orderId = String(body.razorpayOrderId || "");
    const paymentId = String(body.razorpayPaymentId || "");
    const signature = String(body.razorpaySignature || "");

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json({ error: "Missing payment verification fields" }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json({ error: "Payment gateway not configured" }, { status: 500 });
    }

    const expected = crypto.createHmac("sha256", keySecret).update(`${orderId}|${paymentId}`).digest("hex");
    const a = Buffer.from(expected);
    const b = Buffer.from(signature);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }

    /* The signature proves Razorpay took this payment against this order. It
       does not prove the order was for this product, so read the order back.
       Amount and source were set server-side in coach-order; the phone comes
       from the order too, not from the browser. */
    const order = await fetchRs49Order(orderId);
    if (!order || order.product !== "coach") {
      return NextResponse.json({ error: "This payment does not match a coach call booking" }, { status: 400 });
    }

    if (order.phone10) await markRs49Paid(order, paymentId, { paidAt: Date.now(), withActivity: true });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Coach Verify] error:", error);
    return NextResponse.json({ error: "Could not confirm the payment" }, { status: 500 });
  }
}
