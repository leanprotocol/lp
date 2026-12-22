export const runtime = "nodejs";

/* Checks the Conversions API token without a real lead.

   1. Events Manager > the pixel's dataset > Test events: choose Website, open
      "Confirm that your server's events are set up correctly" and note the
      test code (TEST and some digits). Keep that page open.
   2. Signed in to /admin, open /api/admin/meta-capi-test?code=TEST12345

   This sends Meta one test Lead with that code (made-up phone, your browser),
   so it shows in Test events and never counts as a lead, and shows Meta's
   reply here. "events_received": 1 means the token works and Meta took the
   event; an "error" from Meta says what is wrong. See lib/meta-capi.ts. */

import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth/middleware";
import { metaContext, sendMetaTestLead } from "@/lib/meta-capi";

export async function GET(request: NextRequest) {
  const { authorized, response } = await requireAuth(request, ["admin"]);
  if (!authorized) return response!;

  const code = (new URL(request.url).searchParams.get("code") || "").trim().toUpperCase();
  if (!/^TEST[A-Z0-9]{2,20}$/.test(code)) {
    return NextResponse.json(
      { ok: false, error: "Add ?code=TEST... : the test code from Events Manager > Test events." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const result = await sendMetaTestLead(metaContext(request), code);
  return NextResponse.json(
    { ok: result.status === 200, test_event_code: code, ...result },
    { headers: { "Cache-Control": "no-store" } }
  );
}
