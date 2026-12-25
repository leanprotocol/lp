export const runtime = "nodejs";

/* Verifies a New Year Starter Pack payment (/medical-assessment/thankyou) and
   tells TeleCRM, so callers can see who has paid and book the blood test. The
   lead already exists - /api/users/lead created it at the form - and both
   updates below find it by phone number.

   1. Lead fields (Async API, autoupdatelead): assessment_payment = "Paid",
      assessment_amount, assessment_paid_on, razorpay_payment_id, and since
      25 Dec 2026 the same payment fields /assessment writes
      (lib/assessment-crm.ts): coach_call_payment = "Paid", coach_call_amount,
      coach_call_paid_on, razorpay_order_id and coach_call_plan = "Starter Pack
      (Rs 1,699)". These API names must exist in TeleCRM under Settings -> Lead
      Fields; a misspelt or missing name is dropped by TeleCRM without an
      error.
   2. A PAYMENT activity on the lead's timeline (Sync API), next to calls and
      notes. A payment ID is logged once per server instance, so a retried
      verify does not add a second activity.

   It does NOT change the lead's pipeline status, and does NOT send `source`
   (which would overwrite the questionnaire attribution).

   TeleCRM trouble never blocks the buyer: the payment is real once the
   signature and order check pass, so the confirmation is shown regardless and
   any CRM miss is logged. Razorpay keeps the payment either way.
   Modelled on api/users/coach-verify. */

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import { ACCEPTED_ORDER_AMOUNTS_INR, OFFER_AMOUNT_INR, OFFER_ORDER_SOURCE, OFFER_PLAN_LABEL } from "../../../../content/medical-assessment";

const ENTERPRISE = process.env.TELECRM_ENTERPRISE_ID;
const ASYNC_TOKEN = process.env.TELECRM_API_TOKEN;
const SYNC_TOKEN = process.env.TELECRM_SYNC_TOKEN;
const ASYNC_URL = ENTERPRISE ? `https://next-api.telecrm.in/enterprise/${ENTERPRISE}/autoupdatelead` : null;
const SYNC_BASE = ENTERPRISE ? `https://next.telecrm.in/autoupdate/v2/enterprise/${ENTERPRISE}` : null;

/* TeleCRM field API names. Create these under Lead Fields -> Information
   before launch (razorpay_payment_id already exists for the coach call). */
const F = {
  payment: "assessment_payment",
  amount: "assessment_amount",
  paidOn: "assessment_paid_on",
  paymentId: "razorpay_payment_id",
} as const;

/* The payment fields /assessment writes (lib/assessment-crm.ts CRM_FIELDS),
   so callers see Starter Pack and assessment payments in the same columns;
   coach_call_plan says which product it was. */
const C = {
  payment: "coach_call_payment",
  amount: "coach_call_amount",
  paidOn: "coach_call_paid_on",
  orderId: "razorpay_order_id",
  plan: "coach_call_plan",
} as const;

/* The plan name for the amount actually paid: the current price, or the old
   one for an order opened just before the price change. */
const planLabel = (amountInr: number) =>
  amountInr === OFFER_AMOUNT_INR ? OFFER_PLAN_LABEL : `Starter Pack (Rs ${amountInr.toLocaleString("en-IN")})`;

async function updateLeadFields(phone91: string, paymentId: string, orderId: string, amountInr: number, paidAt: number) {
  if (!ASYNC_URL || !ASYNC_TOKEN) {
    console.log("[Medical Assessment Verify] TeleCRM async not configured");
    return false;
  }
  try {
    const res = await fetch(ASYNC_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${ASYNC_TOKEN}` },
      body: JSON.stringify({
        fields: {
          phone: phone91,
          [F.payment]: "Paid",
          [F.amount]: amountInr,
          [F.paidOn]: paidAt,
          [F.paymentId]: paymentId,
          [C.payment]: "Paid",
          [C.amount]: amountInr,
          [C.paidOn]: paidAt,
          [C.orderId]: orderId,
          [C.plan]: planLabel(amountInr),
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[Medical Assessment Verify] fields rejected:", res.status, (await res.text().catch(() => "")).slice(0, 300));
      return false;
    }
    return true;
  } catch (e) {
    console.error("[Medical Assessment Verify] fields push failed:", e);
    return false;
  }
}

async function addPaymentActivity(phone91: string, amountInr: number) {
  if (!SYNC_BASE || !SYNC_TOKEN) {
    console.log("[Medical Assessment Verify] TELECRM_SYNC_TOKEN not set - payment activity skipped");
    return false;
  }
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${SYNC_TOKEN}` };
  try {
    const sr = await fetch(`${SYNC_BASE}/lead/search?skip=0&limit=1`, {
      method: "POST",
      headers,
      body: JSON.stringify({ fields: { phone: phone91 } }),
      signal: AbortSignal.timeout(8000),
    });
    if (!sr.ok) throw new Error(`search ${sr.status}`);
    const found = await sr.json();
    const lead = Array.isArray(found?.data) ? found.data[0] : null;
    if (!lead?.id) throw new Error("lead not found by phone");

    const ar = await fetch(`${SYNC_BASE}/lead/${encodeURIComponent(lead.id)}/action`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        actions: [{ type: "PAYMENT", status: "COMPLETED", currency: "INR", amount: String(amountInr) }],
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!ar.ok) throw new Error(`action ${ar.status}: ${(await ar.text().catch(() => "")).slice(0, 200)}`);
    return true;
  } catch (e) {
    console.error("[Medical Assessment Verify] payment activity failed:", e);
    return false;
  }
}

/* One payment activity per payment, even if verify is called twice. */
const recentlyLogged = new Map<string, number>();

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

    const phone = String(notes.phone || "").replace(/\D/g, "");
    if (phone) {
      const phone91 = `91${phone}`;
      const paidAt = Date.now();
      await updateLeadFields(phone91, paymentId, orderId, amountInr, paidAt);

      const now = Date.now();
      for (const [id, t] of recentlyLogged) if (now - t > 24 * 60 * 60 * 1000) recentlyLogged.delete(id);
      if (!recentlyLogged.has(paymentId)) {
        recentlyLogged.set(paymentId, now);
        const ok = await addPaymentActivity(phone91, amountInr);
        if (!ok) recentlyLogged.delete(paymentId);
      }
    } else {
      console.error("[Medical Assessment Verify] order has no phone in notes:", orderId);
    }

    return NextResponse.json({ success: true, paymentId });
  } catch (error) {
    console.error("[Medical Assessment Verify] error:", error);
    return NextResponse.json({ error: "Could not verify payment" }, { status: 500 });
  }
}
