// lib/meta-capi.ts
// The server copy of each Lead, sent to Meta's Conversions API.
//
// The browser pixel already sends Lead, but with little to match on: the
// pixel was started without the lead's details, and the pixel's health
// "core setup" restriction leaves automatic advanced matching unavailable.
// Event Match Quality sat around 6. This sends the same Lead from the server
// with the lead's phone and name (SHA-256 hashed, as Meta requires), the
// _fbp browser cookie and _fbc click ID, IP address and browser. The pixel's
// Lead carries the same event ID, so Meta keeps one event and merges the
// details. It also counts leads whose browsers block the pixel.
//
// Sent only when the form supplied an event ID, so a page cached from before
// this change cannot produce a Lead that Meta counts twice.
//
// Nothing about health goes to Meta: no answers, BMI, goals or conditions,
// and the page address is sent without its query string (core setup drops
// those anyway). Custom data is not sent.
//
// Needs META_CAPI_TOKEN: Events Manager > the pixel's dataset > Settings >
// Conversions API > Generate access token. Without it, nothing is sent and
// the browser Lead works as before. META_CAPI_TEST_CODE (optional) sends the
// events to Events Manager > Test events instead of counting them.
//
// Meta trouble never blocks a lead: everything here logs and returns false.
//
// Every attempt leaves one line in the Vercel logs, starting "[Meta CAPI]":
// "Lead sent" with Meta's reply (events_received, fbtrace_id), "Lead
// rejected" with Meta's error, "Lead not sent", "META_CAPI_TOKEN not set", or
// "no event ID from the ... form" when a lead route had nothing to send.
// To check the token without a real lead, an admin can send one test Lead to
// Events Manager > Test events: /api/admin/meta-capi-test?code=TEST12345.

import { createHash, randomUUID } from "crypto";
import type { NextRequest } from "next/server";
import { META_PIXEL_ID } from "@/lib/meta-pixel";

const GRAPH_VERSION = "v25.0";
const LOG = "[Meta CAPI]";

const sha256 = (v: string) => createHash("sha256").update(v, "utf8").digest("hex");

/** What the server copy needs from the request, read before the response is
 *  sent (the Lead itself goes out afterwards, through next/server after()). */
export type MetaRequestContext = { ip?: string; userAgent?: string; fbp?: string; fbc?: string; referer?: string };

export function metaContext(request: NextRequest): MetaRequestContext {
  const h = request.headers;
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || undefined;
  return {
    ip,
    userAgent: h.get("user-agent") || undefined,
    fbp: request.cookies.get("_fbp")?.value || undefined,
    fbc: request.cookies.get("_fbc")?.value || undefined,
    referer: h.get("referer") || undefined,
  };
}

/* Meta's click ID (fbc), kept exactly as Meta writes it: never hashed, case
   unchanged. Format fb.1.<click time in ms>.<fbclid>. Only characters that
   are safe inside a JSON string get through, because TeleCRM's Meta CAPI
   templates paste the value straight into their request body. */
const FBC_RE = /^fb\.\d\.\d{10,16}\.[A-Za-z0-9_.-]{4,500}$/;
const FBCLID_RE = /^[A-Za-z0-9_.-]{4,500}$/;

/** The Meta click ID for a lead, or "" when the visit did not come from a
 *  Meta ad. Meta's own _fbc cookie (set by the pixel) when it holds this
 *  click; otherwise built from the ad's fbclid, as Meta's fbc guide
 *  describes. A lead route works it out once and uses it twice: in TeleCRM's
 *  fbc field, which TeleCRM's Meta CAPI templates send with later events
 *  (Qualified, the payments), and in the website's own Lead event, so both
 *  carry the same value. */
export function leadFbc(savedFbc?: string, fbclid?: string): string {
  const saved = String(savedFbc || "").trim();
  const id = String(fbclid || "").trim();
  const savedOk = FBC_RE.test(saved);
  if (!FBCLID_RE.test(id)) return savedOk ? saved : "";
  if (savedOk && saved.includes(id)) return saved;
  return `fb.1.${Date.now()}.${id}`;
}

const FBP_RE = /^fb\.\d\.\d{10,16}\.[A-Za-z0-9_.-]{1,100}$/;
const IP_RE = /^[0-9a-fA-F:.]{3,45}$/;

/** What TeleCRM keeps with each lead so its Meta CAPI templates can match
 *  later events (Qualified, the payments) to the person. Keys are TeleCRM
 *  field API names: fbc (click ID) and fbp (browser ID) exactly as Meta wrote
 *  them, client_ip and client_user_agent from the form submission, and
 *  meta_fn / meta_ln, the first name and surname hashed as Meta asks.
 *  Blank values are left out, so a value saved on an earlier visit is not
 *  wiped. Every value is safe inside a JSON string, because the templates
 *  paste them straight into their request body. Call after ctx.fbc has been
 *  set with leadFbc(). */
export function leadMatchFields(ctx: MetaRequestContext, name: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (ctx.fbc && FBC_RE.test(ctx.fbc)) out.fbc = ctx.fbc;
  if (ctx.fbp && FBP_RE.test(ctx.fbp)) out.fbp = ctx.fbp;
  if (ctx.ip && IP_RE.test(ctx.ip)) out.client_ip = ctx.ip;
  const ua = String(ctx.userAgent || "").replace(/[^\x20-\x7e]/g, "").replace(/["\\]/g, "").trim().slice(0, 400);
  if (ua) out.client_user_agent = ua;
  const { fn, ln } = nameParts(name || "");
  if (fn) out.meta_fn = sha256(fn);
  if (ln) out.meta_ln = sha256(ln);
  return out;
}

/** Logged by a lead route that saved a lead but got no event ID from the
 *  form (a page loaded before 21 Dec 2026, or an old copy of the form). */
export function noteMissingLeadEventId(form: string): void {
  console.log(LOG, `no event ID from the ${form} form - server Lead not sent`);
}

type MetaReply = { events_received?: number; messages?: unknown[]; fbtrace_id?: string };

/** One POST to the dataset's events endpoint. Throws only on network failure
 *  or timeout; the caller catches. */
async function postEvents(token: string, body: Record<string, unknown>): Promise<{ status: number; reply: MetaReply | null; text: string }> {
  const res = await fetch(
    `https://graph.facebook.com/${GRAPH_VERSION}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    }
  );
  const text = await res.text().catch(() => "");
  let reply: MetaReply | null = null;
  try {
    reply = JSON.parse(text) as MetaReply;
  } catch {
    /* not JSON */
  }
  return { status: res.status, reply, text };
}

/** The event ID the form sent, or null if it is missing or malformed. */
export function readLeadEventId(v: unknown): string | null {
  const s = typeof v === "string" ? v.trim() : "";
  return /^[A-Za-z0-9._:-]{8,100}$/.test(s) ? s : null;
}

/** Lower case, digits and punctuation removed, as Meta normalises names. */
function nameParts(full: string): { fn?: string; ln?: string } {
  const parts = full
    .toLowerCase()
    .replace(/[0-9.,'"()_-]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return { fn: parts[0], ln: parts.length > 1 ? parts[parts.length - 1] : undefined };
}

/** The page address without query string or fragment. */
function cleanUrl(u?: string): string | undefined {
  if (!u) return undefined;
  try {
    const x = new URL(u);
    if (x.protocol !== "https:" && x.protocol !== "http:") return undefined;
    return `${x.origin}${x.pathname}`;
  } catch {
    return undefined;
  }
}

export async function sendMetaLead(
  ctx: MetaRequestContext,
  lead: { eventId: string; phone10: string; name: string; fbclid?: string; pageUrl?: string }
): Promise<boolean> {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) {
    console.log(LOG, "META_CAPI_TOKEN not set - server Lead not sent");
    return false;
  }
  if (!/^[6-9]\d{9}$/.test(lead.phone10)) {
    console.log(LOG, "no valid phone - server Lead not sent", { event_id: lead.eventId });
    return false;
  }

  const phone = `91${lead.phone10}`;
  const { fn, ln } = nameParts(lead.name || "");
  const fbc = leadFbc(ctx.fbc, lead.fbclid) || undefined;

  const userData: Record<string, unknown> = {
    ph: [sha256(phone)],
    external_id: [sha256(phone)],
    country: [sha256("in")],
    ...(fn ? { fn: [sha256(fn)] } : {}),
    ...(ln ? { ln: [sha256(ln)] } : {}),
    ...(ctx.ip ? { client_ip_address: ctx.ip } : {}),
    ...(ctx.userAgent ? { client_user_agent: ctx.userAgent } : {}),
    ...(ctx.fbp ? { fbp: ctx.fbp } : {}),
    ...(fbc ? { fbc } : {}),
  };

  const sourceUrl = cleanUrl(lead.pageUrl) || cleanUrl(ctx.referer);
  const body: Record<string, unknown> = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: lead.eventId,
        action_source: "website",
        ...(sourceUrl ? { event_source_url: sourceUrl } : {}),
        user_data: userData,
      },
    ],
  };
  const testCode = process.env.META_CAPI_TEST_CODE;
  if (testCode) body.test_event_code = testCode;

  try {
    const { status, reply, text } = await postEvents(token, body);
    if (status < 200 || status >= 300) {
      console.error(LOG, "Lead rejected:", status, text.slice(0, 300));
      return false;
    }
    console.log(
      LOG,
      "Lead sent:",
      JSON.stringify({
        event_id: lead.eventId,
        events_received: reply?.events_received ?? null,
        messages: reply?.messages ?? [],
        fbtrace_id: reply?.fbtrace_id ?? null,
        test_event_code: testCode ? true : false,
      })
    );
    return true;
  } catch (e) {
    console.error(LOG, "Lead not sent:", e);
    return false;
  }
}

/** One test Lead for Events Manager > Test events, for
 *  /api/admin/meta-capi-test. Sent only with a test code, so it never counts
 *  as a lead. The phone is made up; the browser and address are the admin's.
 *  Returns Meta's reply so the admin can see it. */
export async function sendMetaTestLead(
  ctx: MetaRequestContext,
  testCode: string
): Promise<{ tokenSet: boolean; status?: number; reply?: unknown; error?: string }> {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return { tokenSet: false, error: "META_CAPI_TOKEN not set" };
  const body: Record<string, unknown> = {
    test_event_code: testCode,
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: `test.${randomUUID()}`,
        action_source: "website",
        event_source_url: "https://forms.leanprotocol.in/",
        user_data: {
          ph: [sha256("919000000000")],
          external_id: [sha256("lp-capi-test")],
          country: [sha256("in")],
          ...(ctx.ip ? { client_ip_address: ctx.ip } : {}),
          ...(ctx.userAgent ? { client_user_agent: ctx.userAgent } : {}),
          ...(ctx.fbp ? { fbp: ctx.fbp } : {}),
        },
      },
    ],
  };
  try {
    const { status, reply, text } = await postEvents(token, body);
    console.log(LOG, "test Lead:", status, text.slice(0, 300));
    return { tokenSet: true, status, reply: reply ?? text.slice(0, 500) };
  } catch (e) {
    console.error(LOG, "test Lead not sent:", e);
    return { tokenSet: true, error: e instanceof Error ? e.message : String(e) };
  }
}
