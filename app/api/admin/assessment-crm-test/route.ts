export const runtime = "nodejs";
export const maxDuration = 60;

/* Sends TeleCRM one paid Starter Pack lead without a real payment, to test
   the TeleCRM workflow "On Payment Completed Coach Call Paid CAP", whose
   Rs 1,699 branch sends "Assessment Paid" to Meta.

   Signed in to /admin, open
     /api/admin/assessment-crm-test?phone=9XXXXXXXXX&name=Test
   It does what a real buyer's visit does, in the same order:
     1. the lead the /medical-assessment form sends (through /api/users/lead),
        without the Meta Lead event;
     2. a few seconds later, the paid request /api/medical-assessment/verify
        sends: the assessment_* fields and a Rs 1,699 PAYMENT entry, with
        made-up order and payment IDs starting order_TEST / pay_TEST.
   The PAYMENT entry starts the workflow, which sends Meta a real
   "Assessment Paid" (Rs 1,699) unless the TeleCRM template "Meta CAPI -
   Assessment Paid" carries a test_event_code: add one first (Events Manager
   > Test events) and take it out afterwards.

   Use a number you own: the lead is real, and gets the same WhatsApp
   messages as any new lead. Nothing is charged and Razorpay is not called. */

import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth/middleware";
import {
  CRM_FIELDS,
  PAID_OPTION,
  crmConfigured,
  markAssessmentPaidDetailed,
  pushLeadFields,
} from "@/lib/assessment-crm";
import { LEAD_SOURCE, OFFER_AMOUNT_INR, OFFER_PLAN_LABEL } from "@/content/medical-assessment";

const noStore = { "Cache-Control": "no-store" };
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(request: NextRequest) {
  const { authorized, response } = await requireAuth(request, ["admin"]);
  if (!authorized) return response!;

  const params = new URL(request.url).searchParams;
  const phone10 = (params.get("phone") || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  const name = (params.get("name") || "").trim().slice(0, 100) || "Test lead";
  if (!/^[6-9]\d{9}$/.test(phone10)) {
    return NextResponse.json(
      { ok: false, error: "Add ?phone= with a 10-digit mobile number you own, and optionally &name=" },
      { status: 400, headers: noStore }
    );
  }
  if (!crmConfigured()) {
    return NextResponse.json(
      { ok: false, error: "TeleCRM keys are not set on this deployment." },
      { status: 500, headers: noStore }
    );
  }

  // 1. The lead, as the form creates it.
  const lead = {
    name,
    phone: `91${phone10}`,
    source: LEAD_SOURCE,
    page_url: "admin test: /api/admin/assessment-crm-test",
  };
  const leadOk = await pushLeadFields(lead);

  // 2. The payment, as /api/medical-assessment/verify sends it. A real lead is
  //    minutes old by then; this one needs a few seconds before TeleCRM can
  //    find it by phone for the PAYMENT entry, so wait, and try again if not.
  const stamp = Date.now().toString(36).toUpperCase();
  const orderId = `order_TEST${stamp}`;
  const paymentId = `pay_TEST${stamp}`;
  let paid = { fieldsOk: false, activityOk: false };
  let attempts = 0;
  for (const wait of [6000, 6000, 8000, 10000]) {
    await sleep(wait);
    attempts++;
    paid = await markAssessmentPaidDetailed({
      phone10,
      orderId,
      paymentId,
      withActivity: true,
      amountInr: OFFER_AMOUNT_INR,
      plan: OFFER_PLAN_LABEL,
    });
    if (paid.activityOk) break;
  }

  const ok = leadOk && paid.fieldsOk && paid.activityOk;
  return NextResponse.json(
    {
      ok,
      sent: {
        lead,
        paid: {
          [CRM_FIELDS.payment]: PAID_OPTION,
          [CRM_FIELDS.amount]: OFFER_AMOUNT_INR,
          [CRM_FIELDS.plan]: OFFER_PLAN_LABEL,
          [CRM_FIELDS.orderId]: orderId,
          [CRM_FIELDS.paymentId]: paymentId,
          [CRM_FIELDS.paidOn]: "now",
        },
        payment_entry: `PAYMENT, COMPLETED, INR ${OFFER_AMOUNT_INR}`,
      },
      results: {
        leadFieldsOk: leadOk,
        paidFieldsOk: paid.fieldsOk,
        paymentEntryOk: paid.activityOk,
        attempts,
      },
      next: ok
        ? "Open the lead in TeleCRM, then the workflow's Executions tab, then Events Manager > Test events."
        : "Something did not go through: search the Vercel logs for [Assessment CRM].",
    },
    { headers: noStore }
  );
}
