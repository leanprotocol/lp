// lib/rs49-crm.ts
// Marks a lead "paid" in TeleCRM for the three Rs 49 products. Used by their
// verify routes, by the Razorpay webhook and by the admin backfill, so the
// field names live in one place.
//
//   product  page                                   order source (notes.source)
//   coach    /users and /users2 thank-you,           "users-coach-call"
//            /talk-to-health-coach                  (content/users-next.ts)
//   quiz     /course-quiz                           "course-quiz-funnel"
//                                                   (content/course-quiz.ts)
//   start    /start/checkout (GLP-1 doctor consult) "start-checkout"
//                                                   (app/api/start/create-order)
//
// Why the webhook matters (19 Dec 2026): the buyer's browser normally calls
// /verify, which updates TeleCRM. With UPI the buyer often approves the
// payment in their UPI app after Checkout has shown "timed out", or the
// browser tab is closed or reloaded while they are in GPay or PhonePe. The
// money still arrives and Razorpay still captures it, but /verify never runs,
// so the lead stayed unpaid. Razorpay sends payment.captured to the webhook
// for every captured payment; syncRs49PaymentFromWebhook() turns that into
// the same TeleCRM update, reading the phone from the order's own notes.
//
// TeleCRM trouble never blocks a buyer: every function here logs and returns
// false instead of throwing.

import Razorpay from "razorpay";
import { COACH_AMOUNT_INR, COACH_ORDER_SOURCE } from "@/content/users-next";
import { QUIZ_PRICE_INR, QUIZ_ORDER_SOURCE } from "@/content/course-quiz";

/* Must match app/api/start/create-order (CONSULT_AMOUNT_INR and notes.source). */
export const START_AMOUNT_INR = 49;
export const START_ORDER_SOURCE = "start-checkout";

const ENTERPRISE = process.env.TELECRM_ENTERPRISE_ID;
const ASYNC_TOKEN = process.env.TELECRM_API_TOKEN;
const SYNC_TOKEN = process.env.TELECRM_SYNC_TOKEN;
const ASYNC_URL = ENTERPRISE ? `https://next-api.telecrm.in/enterprise/${ENTERPRISE}/autoupdatelead` : null;
const SYNC_BASE = ENTERPRISE ? `https://next.telecrm.in/autoupdate/v2/enterprise/${ENTERPRISE}` : null;

const LOG = "[Rs49 CRM]";

export type Rs49Product = "coach" | "quiz" | "start";

const PRODUCTS: Record<Rs49Product, { source: string; amountInr: number }> = {
  coach: { source: COACH_ORDER_SOURCE, amountInr: COACH_AMOUNT_INR },
  quiz: { source: QUIZ_ORDER_SOURCE, amountInr: QUIZ_PRICE_INR },
  start: { source: START_ORDER_SOURCE, amountInr: START_AMOUNT_INR },
};

/** Amounts in paise that can belong to one of these products. The webhook
 *  uses this to skip every other payment without calling Razorpay. */
export const RS49_AMOUNTS_PAISE = new Set(Object.values(PRODUCTS).map((p) => p.amountInr * 100));

export type Rs49Order = {
  product: Rs49Product;
  orderId: string;
  amountInr: number;
  phone10: string;
  notes: Record<string, string>;
};

/** Reads the order back from Razorpay and says which Rs 49 product it was.
 *  Amount, source and phone come from the order, set on the server when it
 *  was created, never from the browser. Null for any other order. */
export async function fetchRs49Order(orderId: string): Promise<Rs49Order | null> {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret || !/^order_\w+$/.test(orderId)) return null;
  const order = (await new Razorpay({ key_id: keyId, key_secret: keySecret }).orders.fetch(orderId)) as unknown as {
    id: string;
    amount: number | string;
    notes?: Record<string, string> | unknown[];
  };
  const notes = order.notes && !Array.isArray(order.notes) ? (order.notes as Record<string, string>) : {};
  const entry = (Object.entries(PRODUCTS) as Array<[Rs49Product, { source: string; amountInr: number }]>).find(
    ([, p]) => notes.source === p.source && Number(order.amount) === p.amountInr * 100
  );
  if (!entry) return null;
  const phone10 = String(notes.phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  return { product: entry[0], orderId: order.id, amountInr: entry[1].amountInr, phone10, notes };
}

/** Create or update a lead through the Async API. Empty values are dropped. */
async function pushLeadFields(fields: Record<string, unknown>): Promise<boolean> {
  if (!ASYNC_URL || !ASYNC_TOKEN) {
    console.log(LOG, "TeleCRM async not configured - fields not sent");
    return false;
  }
  const clean = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== "" && v !== null && v !== undefined));
  try {
    const res = await fetch(ASYNC_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${ASYNC_TOKEN}` },
      body: JSON.stringify({ fields: clean }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(LOG, "fields rejected:", res.status, (await res.text().catch(() => "")).slice(0, 300));
      return false;
    }
    return true;
  } catch (e) {
    console.error(LOG, "fields push failed:", e);
    return false;
  }
}

/** Adds a PAYMENT entry to the lead's timeline (Sync API), found by phone. */
async function addPaymentActivity(phone91: string, amountInr: number): Promise<boolean> {
  if (!SYNC_BASE || !SYNC_TOKEN) {
    console.log(LOG, "TELECRM_SYNC_TOKEN not set - payment activity skipped");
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
      body: JSON.stringify({ actions: [{ type: "PAYMENT", status: "COMPLETED", currency: "INR", amount: String(amountInr) }] }),
      signal: AbortSignal.timeout(8000),
    });
    if (!ar.ok) throw new Error(`action ${ar.status}: ${(await ar.text().catch(() => "")).slice(0, 200)}`);
    return true;
  } catch (e) {
    console.error(LOG, "payment activity failed:", e);
    return false;
  }
}

/* One timeline entry per payment, even if verify is called twice.
   Per server instance only; the lead fields are safe to repeat. */
const logged = new Map<string, number>();
function firstTime(key: string): boolean {
  const now = Date.now();
  for (const [k, t] of logged) if (now - t > 24 * 60 * 60 * 1000) logged.delete(k);
  if (logged.has(key)) return false;
  logged.set(key, now);
  return true;
}

/** Marks the lead paid, with each product's own TeleCRM fields (unchanged from
 *  the original verify routes). withActivity adds the coach call's PAYMENT
 *  timeline entry; only /verify asks for it, so a normal payment, which also
 *  reaches the webhook, is not logged twice. */
export async function markRs49Paid(
  order: Rs49Order,
  paymentId: string,
  opts: { paidAt: number; withActivity: boolean }
): Promise<boolean> {
  if (!/^[6-9]\d{9}$/.test(order.phone10)) {
    console.error(LOG, "PAID but no valid phone on the order:", { orderId: order.orderId, paymentId });
    return false;
  }
  const phone91 = `91${order.phone10}`;
  const n = order.notes;
  let fields: Record<string, unknown>;
  if (order.product === "coach") {
    fields = {
      phone: phone91,
      coach_call_payment: "Paid",
      coach_call_amount: order.amountInr,
      coach_call_paid_on: opts.paidAt,
      razorpay_payment_id: paymentId,
    };
  } else if (order.product === "quiz") {
    fields = {
      phone: phone91,
      name: n.name || undefined,
      course_payment: "Paid",
      course_amount: order.amountInr,
      course_paid_on: opts.paidAt,
      razorpay_payment_id: paymentId,
    };
  } else {
    fields = {
      name: n.name,
      phone: phone91,
      email: n.email,
      city: n.city,
      preferred_time: n.preferred_time,
      bmi: n.bmi,
      product: "GLP-1 Doctor Consultation",
      amount: order.amountInr,
      source: START_ORDER_SOURCE,
      lead_status: "paid",
      razorpay_order_id: order.orderId,
      razorpay_payment_id: paymentId,
    };
  }
  const fieldsOk = await pushLeadFields(fields);
  let activityOk = true;
  if (order.product === "coach" && opts.withActivity && firstTime(`paid:${paymentId}`)) {
    activityOk = await addPaymentActivity(phone91, order.amountInr);
    if (!activityOk) logged.delete(`paid:${paymentId}`);
  }
  if (!fieldsOk || !activityOk) {
    console.error(LOG, "PAID but TeleCRM not fully updated:", { product: order.product, orderId: order.orderId, paymentId, fieldsOk, activityOk });
  }
  return fieldsOk;
}

type RzpPaymentEntity = { id?: string; order_id?: string; amount?: number | string; created_at?: number };

/** Called by app/api/webhooks/razorpay for payment.captured. Skips every
 *  payment that is not Rs 49 without calling Razorpay; for the rest, reads
 *  the order and marks the lead paid. Lead fields only: the coach call's
 *  timeline entry is written by /verify. */
export async function syncRs49PaymentFromWebhook(event: string, payment: RzpPaymentEntity | undefined): Promise<void> {
  if (event !== "payment.captured" || !payment?.id || !payment.order_id) return;
  if (!RS49_AMOUNTS_PAISE.has(Number(payment.amount))) return;
  const order = await fetchRs49Order(payment.order_id);
  if (!order) return;
  const paidAt = payment.created_at ? Number(payment.created_at) * 1000 : Date.now();
  await markRs49Paid(order, String(payment.id), { paidAt, withActivity: false });
}
