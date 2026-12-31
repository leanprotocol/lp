export const runtime = "nodejs";

/* The lead from /assessment, written the moment someone submits either form:
   the corner pop-up ("Get a call back") or the details step before payment
   ("Continue to payment"). It runs BEFORE Razorpay opens, so an abandoned
   payment is still a lead worth calling.

   TeleCRM fields sent (all already used by /api/users/lead and
   /api/course-quiz/lead): name, phone, source, lead_channel, utm_source,
   utm_medium, utm_campaign, utm_content, utm_term, campaign_id, gclid, fbclid,
   page_url, referrer, consent_contact, consent_recorded_at; and the Meta
   matching fields (fbc, fbp, client_ip, client_user_agent, meta_fn,
   meta_ln: lib/meta-capi.ts leadMatchFields) when there are any.
   source is "assessment-1699-popup" or "assessment-1699-book". */

import { NextRequest, NextResponse, after } from "next/server";
import { leadFbc, leadMatchFields, metaContext, noteMissingLeadEventId, readLeadEventId, sendMetaLead } from "@/lib/meta-capi";
import { LEAD_SOURCES, LEAD_SOURCE_BOOK, type LeadSource } from "@/content/assessment";
import { crmConfigured, pushLeadFields } from "@/lib/assessment-crm";
import { readTouch, unpaidChannel } from "@/lib/lead-touch";

const clip = (v: unknown, n = 300) => String(v ?? "").slice(0, n);

/* Same rule as the other funnels: a click ID beats utm_source, because the
   ad platforms add them even when nobody tagged the campaign. A lead with no
   ad click and no utm_source is "Organic search" or "Organic / Direct". */
function leadChannel(utmSource?: string, gclid?: string, fbclid?: string, unpaid = "Organic / Direct"): string {
  const src = (utmSource || "").toLowerCase();
  if (gclid || src === "google") return "Google Ads";
  if (fbclid || ["meta", "facebook", "fb", "instagram", "ig"].includes(src)) return "Meta Ads";
  if (["chatgpt", "openai"].includes(src)) return "OpenAI Ads";
  return src || unpaid;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const name = clip(body.name, 100).trim();
    const phone10 = String(body.phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone10)) {
      return NextResponse.json({ error: "A valid name and 10-digit mobile number are required" }, { status: 400 });
    }

    const source: LeadSource = (LEAD_SOURCES as readonly string[]).includes(String(body.source))
      ? (body.source as LeadSource)
      : LEAD_SOURCE_BOOK;

    const utm_source = clip(body.utm_source, 120);
    const gclid = clip(body.gclid, 500);
    const fbclid = clip(body.fbclid, 500);
    const referrer = clip(body.referrer, 500);

    /* As /api/users/lead does: without TeleCRM keys (local development) the
       form still works and the lead is only logged. */
    if (!crmConfigured()) {
      console.log("[Assessment Lead] TeleCRM not configured - lead not sent:", source);
      return NextResponse.json({ success: true });
    }

    // Meta's click ID, worked out once: saved to TeleCRM with the other Meta
    // matching fields (lib/meta-capi.ts leadMatchFields), which TeleCRM's
    // Meta CAPI templates send with later events, and used in the Lead below.
    const ctx = metaContext(request);
    const fbc = leadFbc(ctx.fbc, fbclid);
    ctx.fbc = fbc || undefined;

    const ok = await pushLeadFields({
      name,
      phone: `91${phone10}`,
      source,
      lead_channel: leadChannel(utm_source, gclid, fbclid, unpaidChannel(readTouch(request.headers.get("cookie")), referrer)),
      utm_source,
      utm_medium: clip(body.utm_medium, 120),
      utm_campaign: clip(body.utm_campaign, 200),
      utm_content: clip(body.utm_content, 200),
      utm_term: clip(body.utm_term, 200),
      campaign_id: clip(body.campaign_id, 120),
      gclid,
      fbclid,
      ...leadMatchFields(ctx, name),
      page_url: clip(body.page_url, 1000),
      referrer,
      consent_contact: "Yes",
      consent_recorded_at: new Date().toISOString(),
    });

    if (!ok) {
      return NextResponse.json({ error: "Could not save your details. Please try again." }, { status: 502 });
    }

    // The server copy of this Lead for Meta's Conversions API (lib/meta-capi.ts), sent after the
    // response so the form is not kept waiting. Only with the form's event ID,
    // which the browser Lead also carries, so Meta counts the lead once.
    const metaEventId = readLeadEventId(body.meta_event_id);
    if (metaEventId) {
      after(() => sendMetaLead(ctx, { eventId: metaEventId, phone10, name, fbclid, pageUrl: clip(body.page_url, 1000) }));
    } else {
      noteMissingLeadEventId("assessment");
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Assessment Lead] error:", error);
    return NextResponse.json({ error: "Could not save your details. Please try again." }, { status: 500 });
  }
}
