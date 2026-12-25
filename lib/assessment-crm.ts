// lib/assessment-crm.ts
// TeleCRM and Razorpay helpers for the two Rs 1,699 payments: /assessment
// (app/api/assessment/* and the Razorpay webhook) and the Starter Pack on
// /medical-assessment (app/api/medical-assessment/verify). Both send TeleCRM
// the same request, markAssessmentPaid; assessment_plan says which it was.
//
// TeleCRM lead fields (Settings -> Lead Fields), created on 25 Dec 2026 for
// these two pages only, so the Rs 49 coach call fields (coach_call_*,
// razorpay_payment_id) and the TeleCRM workflow that sends the coach call to
// Meta are left alone. A misspelt or missing API name is dropped by TeleCRM
// without an error.
//   assessment_payment     Dropdown  "paid"
//   assessment_amount      Number    1699
//   assessment_paid_on     Date      time of payment (ms)
//   assessment_payment_id  Text      Razorpay payment ID
//   assessment_order_id    Text      Razorpay order ID
//   assessment_plan        Text      "Medical Assessment (Rs 1,699)" or
//                                    "Starter Pack (Rs 1,699)"
// Plus a PAYMENT activity (COMPLETED) on the lead's timeline through the Sync
// API, written by /verify. That activity starts TeleCRM's "Assessment Paid"
// workflow, which sends the payment to Meta when assessment_payment is paid
// (field changes made through the API do not start TeleCRM workflows). Only
// successful payments are written: a failed or abandoned attempt leaves the
// lead as it was.
//
// TeleCRM trouble never blocks a buyer: a paid order is paid whatever the CRM
// says, so every function here logs and returns false instead of throwing.

import Razorpay from "razorpay";
import {
  ASSESSMENT_AMOUNT_INR,
  ASSESSMENT_ORDER_SOURCE,
  ASSESSMENT_PLAN_LABEL,
} from "@/content/assessment";

const ENTERPRISE = process.env.TELECRM_ENTERPRISE_ID;
const ASYNC_TOKEN = process.env.TELECRM_API_TOKEN;
const SYNC_TOKEN = process.env.TELECRM_SYNC_TOKEN;
const ASYNC_URL = ENTERPRISE ? `https://next-api.telecrm.in/enterprise/${ENTERPRISE}/autoupdatelead` : null;
const SYNC_BASE = ENTERPRISE ? `https://next.telecrm.in/autoupdate/v2/enterprise/${ENTERPRISE}` : null;

/* TeleCRM field API names, exactly as shown under Lead Fields -> Information. */
export const CRM_FIELDS = {
  payment: "assessment_payment",
  amount: "assessment_amount",
  paidOn: "assessment_paid_on",
  paymentId: "assessment_payment_id",
  orderId: "assessment_order_id",
  plan: "assessment_plan",
} as const;

/* The one option of the assessment_payment dropdown, spelt as in TeleCRM. */
export const PAID_OPTION = "paid";

const LOG = "[Assessment CRM]";

/** False on a machine without TeleCRM keys (local development). */
export const crmConfigured = () => !!(ASYNC_URL && ASYNC_TOKEN);

/** Create or update a lead through the Async API. Empty values are dropped. */
export async function pushLeadFields(fields: Record<string, unknown>): Promise<boolean> {
  if (!ASYNC_URL || !ASYNC_TOKEN) {
    console.log(LOG, "TeleCRM async not configured - fields not sent");
    return false;
  }
  const clean = Object.fromEntries(
    Object.entries(fields).filter(([, v]) => v !== "" && v !== null && v !== undefined)
  );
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
      body: JSON.stringify({
        actions: [{ type: "PAYMENT", status: "COMPLETED", currency: "INR", amount: String(amountInr) }],
      }),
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

export type AssessmentOrder = {
  orderId: string;
  phone10: string;
  name: string;
  paid: boolean;
};

/** Reads the order back from Razorpay and checks it is a Rs 1,699 assessment
 *  order. The phone comes from the order, set on the server, never from the
 *  browser. Returns null for any other order. */
export async function fetchAssessmentOrder(orderId: string): Promise<AssessmentOrder | null> {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret || !/^order_\w+$/.test(orderId)) return null;
  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
  const order = (await razorpay.orders.fetch(orderId)) as unknown as {
    id: string;
    amount: number | string;
    amount_paid?: number | string;
    status?: string;
    notes?: Record<string, string>;
  };
  const notes = order.notes || {};
  if (Number(order.amount) !== ASSESSMENT_AMOUNT_INR * 100 || notes.source !== ASSESSMENT_ORDER_SOURCE) return null;
  const phone10 = String(notes.phone || "").replace(/\D/g, "");
  if (!/^[6-9]\d{9}$/.test(phone10)) return null;
  return {
    orderId: order.id,
    phone10,
    name: String(notes.name || ""),
    paid: order.status === "paid" || Number(order.amount_paid || 0) > 0,
  };
}

export type MarkPaidOptions = {
  phone10: string;
  orderId: string;
  paymentId: string;
  withActivity: boolean;
  amountInr?: number;
  plan?: string;
};

/** Marks the lead as paid. Fields always; the timeline entry once. The same
 *  request for both pages: amount and plan default to /assessment's, and the
 *  Starter Pack passes its own. */
export async function markAssessmentPaid(opts: MarkPaidOptions): Promise<boolean> {
  return (await markAssessmentPaidDetailed(opts)).fieldsOk;
}

/** markAssessmentPaid, also saying whether the timeline entry was written
 *  (activityOk is true when none was asked for). For the admin test,
 *  app/api/admin/assessment-crm-test. */
export async function markAssessmentPaidDetailed(
  opts: MarkPaidOptions
): Promise<{ fieldsOk: boolean; activityOk: boolean }> {
  const phone91 = `91${opts.phone10}`;
  const amountInr = opts.amountInr ?? ASSESSMENT_AMOUNT_INR;
  const fieldsOk = await pushLeadFields({
    phone: phone91,
    [CRM_FIELDS.payment]: PAID_OPTION,
    [CRM_FIELDS.amount]: amountInr,
    [CRM_FIELDS.paidOn]: Date.now(),
    [CRM_FIELDS.paymentId]: opts.paymentId,
    [CRM_FIELDS.orderId]: opts.orderId,
    [CRM_FIELDS.plan]: opts.plan ?? ASSESSMENT_PLAN_LABEL,
  });
  let activityOk = true;
  if (opts.withActivity && firstTime(`paid:${opts.paymentId}`)) {
    activityOk = await addPaymentActivity(phone91, amountInr);
    if (!activityOk) logged.delete(`paid:${opts.paymentId}`);
  }
  if (!fieldsOk || !activityOk) {
    console.error(LOG, "PAID but TeleCRM not fully updated:", { orderId: opts.orderId, paymentId: opts.paymentId, fieldsOk, activityOk });
  }
  return { fieldsOk, activityOk };
}

type RzpPaymentEntity = {
  id?: string;
  order_id?: string;
  notes?: Record<string, string> | unknown[];
};

/** Called by app/api/webhooks/razorpay for payment.captured. Acts only on
 *  assessment payments (Checkout sends the source in the payment notes), so
 *  other products are untouched. Keeps TeleCRM right when the buyer's browser
 *  closed before /api/assessment/verify ran. Lead fields only: the timeline
 *  entry is written by /verify. */
export async function syncAssessmentPaymentFromWebhook(
  event: string,
  payment: RzpPaymentEntity | undefined
): Promise<void> {
  if (event !== "payment.captured") return;
  const notes = payment?.notes && !Array.isArray(payment.notes) ? (payment.notes as Record<string, string>) : {};
  if (notes.source !== ASSESSMENT_ORDER_SOURCE || !payment?.order_id) return;
  const order = await fetchAssessmentOrder(payment.order_id);
  if (!order) return;
  await markAssessmentPaid({ phone10: order.phone10, orderId: order.orderId, paymentId: String(payment.id || ""), withActivity: false });
}
