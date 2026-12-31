export const runtime = 'nodejs';

import { NextRequest, NextResponse, after } from 'next/server';
import { readTouch, unpaidChannel } from '@/lib/lead-touch';
import { leadFbc, leadMatchFields, metaContext, noteMissingLeadEventId, readLeadEventId, sendMetaLead } from '@/lib/meta-capi';

const TELECRM_ENTERPRISE_ID = process.env.TELECRM_ENTERPRISE_ID;
const TELECRM_API_TOKEN = process.env.TELECRM_API_TOKEN;
const TELECRM_URL = TELECRM_ENTERPRISE_ID
  ? `https://next-api.telecrm.in/enterprise/${TELECRM_ENTERPRISE_ID}/autoupdatelead`
  : null;

async function pushToCRM(fields: Record<string, any>) {
  if (!TELECRM_URL || !TELECRM_API_TOKEN) {
    console.log('[Users Lead] TeleCRM not configured - lead not sent');
    return { ok: true };
  }
  try {
    // Remove empty strings — only send fields that have values
    const cleanFields = Object.fromEntries(
      Object.entries(fields).filter(([, v]) => v !== '' && v !== null && v !== undefined)
    );

    const res = await fetch(TELECRM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${TELECRM_API_TOKEN}`,
      },
      body: JSON.stringify({ fields: cleanFields }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.error('[Users Lead] TeleCRM rejected request:', res.status, errBody);
      return { ok: false };
    }
    return { ok: true };
  } catch (err) {
    console.error('[Users Lead] TeleCRM push failed:', err);
    return { ok: false };
  }
}

// One clean column to filter on. A click ID wins over utm_source, because
// Google and Meta add them even when nobody remembered to tag the campaign.
// A lead with no ad click and no utm_source is "Organic search" when the visit
// came from a search engine (see lib/lead-touch.ts), otherwise "Organic / Direct".
function leadChannel(utmSource?: string, gclid?: string, fbclid?: string, unpaid = 'Organic / Direct'): string {
  const src = (utmSource || '').toLowerCase();
  if (gclid || src === 'google') return 'Google Ads';
  if (fbclid || ['meta', 'facebook', 'fb', 'instagram', 'ig'].includes(src)) return 'Meta Ads';
  return src || unpaid;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      phone,
      email,
      weight,
      goal,
      timeline,
      support_type,
      source,
      utm_source,
      utm_medium,
      utm_campaign,
      gclid,
      fbclid,
      page_url,
      referrer,
      height_cm,
      bmi,
      conditions,
      conditions_other,
      utm_content,
      utm_term,
      campaign_id,
    } = body as Record<string, string>;

    const cleanPhone = (phone || '').replace(/\D/g, '');
    const phoneDigitsOnly = cleanPhone.replace(/^91/, '');
    if (!name?.trim() || !/^[6-9]\d{9}$/.test(phoneDigitsOnly)) {
      return NextResponse.json(
        { error: 'A valid name and 10-digit mobile number are required' },
        { status: 400 }
      );
    }

    // Meta's click ID, worked out once: saved to TeleCRM with the other Meta
    // matching fields (lib/meta-capi.ts leadMatchFields), which TeleCRM's
    // Meta CAPI templates send with later events, and used in the Lead below.
    const ctx = metaContext(request);
    const fbc = leadFbc(ctx.fbc, fbclid);
    ctx.fbc = fbc || undefined;

    const crmFields = {
      name: name.trim(),
      phone: cleanPhone.startsWith('91') ? cleanPhone : `91${phoneDigitsOnly}`,
      email: email || '',
      weight: weight || '',
      goal: goal || '',
      // Keys follow the CRM field names: lowercase, spaces as underscores.
      // "timeline" matched no field and was silently dropped on every lead.
      when_to_lose_weight: timeline || '',
      height: height_cm || '',
      bmi: Number.isFinite(Number(bmi)) && Number(bmi) > 0 ? Math.round(Number(bmi) * 10) / 10 : '',
      comorbidity: [conditions, conditions_other].filter(Boolean).join('; '),
      support_type: support_type || '',
      source: source || 'users-questionnaire',
      utm_source: utm_source || '',
      utm_medium: utm_medium || '',
      utm_campaign: utm_campaign || '',
      gclid: gclid || '',
      fbclid: fbclid || '',
      ...leadMatchFields(ctx, name.trim()),
      page_url: page_url || '',
      referrer: referrer || '',
      utm_content: utm_content || '',
      utm_term: utm_term || '',
      campaign_id: campaign_id || '',
      lead_channel: leadChannel(
        utm_source,
        gclid,
        fbclid,
        unpaidChannel(readTouch(request.headers.get('cookie')), referrer)
      ),
    };

    // TeleCRM is written straight after the response (next/server after()),
    // so the form does not wait for it: this function runs in Washington
    // (iad1) and TeleCRM is in India, and waiting cost the visitor a second
    // or more on every lead. One retry; a lead that still fails is logged
    // with its phone number so the team can add it by hand.
    after(async () => {
      let saved = await pushToCRM(crmFields);
      if (!saved.ok) {
        await new Promise((r) => setTimeout(r, 2000));
        saved = await pushToCRM(crmFields);
      }
      if (!saved.ok) {
        console.error('[Users Lead] NOT SAVED in TeleCRM after a retry:', { phone: crmFields.phone, name: crmFields.name, source: crmFields.source });
      }
    });

    // The server copy of this Lead for Meta's Conversions API (lib/meta-capi.ts), sent after the
    // response so the form is not kept waiting. Only with the form's event ID,
    // which the browser Lead also carries, so Meta counts the lead once.
    const metaEventId = readLeadEventId(body.meta_event_id);
    if (metaEventId) {
      after(() => sendMetaLead(ctx, { eventId: metaEventId, phone10: phoneDigitsOnly, name: name.trim(), fbclid, pageUrl: page_url }));
    } else {
      noteMissingLeadEventId('users');
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Users lead error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
