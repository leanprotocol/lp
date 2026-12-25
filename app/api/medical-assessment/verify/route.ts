export const runtime = "nodejs";

/* Verifies a Starter Pack payment (/medical-assessment/thankyou) and tells
   TeleCRM, so callers can see who has paid and book the blood test. The lead
   already exists - /api/users/lead created it at the form - and every update
   finds it by phone number.

   TeleCRM gets the same request as an /assessment payment
   (lib/assessment-crm.ts, markAssessmentPaid): the assessment_* lead fields,
   with assessment_plan = "Starter Pack (Rs 1,699)" so the team can tell the
   two pages apart, and a PAYMENT activity on the lead's timeline (once per
   payment), which starts TeleCRM's "Assessment Paid" workflow for Meta. It
   does NOT change the lead's pipeline status, send `source` (which would
   overwrite the questionnaire attribution), or write the Rs 49 coach call
   fields.

   TeleCRM trouble never blocks the buyer: the payment is real once the
   signature and order check pass, so the confirmation is shown regardless and
   any CRM miss is logged. Razorpay keeps the payment either way. */

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import { markAssessmentPaid } from "@/lib/assessment-crm";
import { ACCEPTED_ORDER_AMOUNTS_INR, OFFER_AMOUNT_INR, OFFER_ORDER_SOURCE, OFFER_PLAN_LABEL } from "../../../../content/medical-assessment";

/* The plan name for the amount actually paid: the current price, or the old
   one for an order opened just before the price change. */
const planLabel = (amountInr: number) =>
  amountInr === OFFER_AMOUNT_INR ? OFFER_PLAN_LABEL : `Starter Pack (Rs ${amountInr.toLocaleString("en-IN")})`;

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
       Amount and source were set server-side in /order; the phone comes from
       the order too, not from the browser. */
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = (await razorpay.orders.fetch(orderId)) as unknown as {
      amount: number | string;
      notes?: Record<string, string>;
    };
    const notes = order.notes || {};
    const amountInr = Number(order.amount) / 100;
    if (!ACCEPTED_ORDER_AMOUNTS_INR.includes(amountInr) || notes.source !== OFFER_ORDER_SOURCE) {
      return NextResponse.json({ error: "This payment does not match a Starter Pack booking" }, { status: 400 });
    }

    const phone10 = String(notes.phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (/^[6-9]\d{9}$/.test(phone10)) {
      await markAssessmentPaid({ phone10, orderId, paymentId, withActivity: true, amountInr, plan: planLabel(amountInr) });
    } else {
      console.error("[Medical Assessment Verify] order has no valid phone in notes:", orderId);
    }

    return NextResponse.json({ success: true, paymentId });
  } catch (error) {
    console.error("[Medical Assessment Verify] error:", error);
    return NextResponse.json({ error: "Could not verify payment" }, { status: 500 });
  }
}
