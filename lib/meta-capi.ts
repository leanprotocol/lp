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

import { createHash } from "crypto";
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
  if (!/^[6-9]\d{9}$/.test(lead.phone10)) return false;

  const phone = `91${lead.phone10}`;
  const { fn, ln } = nameParts(lead.name || "");
  const fbclid = (lead.fbclid || "").trim();
  const fbc = ctx.fbc || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined);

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
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) {
      console.error(LOG, "Lead rejected:", res.status, (await res.text().catch(() => "")).slice(0, 300));
      return false;
    }
    return true;
  } catch (e) {
    console.error(LOG, "Lead not sent:", e);
    return false;
  }
}
