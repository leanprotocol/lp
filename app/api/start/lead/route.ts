export const runtime = 'nodejs';

import { NextRequest, NextResponse } from 'next/server';
import { leadFbc, leadMatchFields, metaContext } from '@/lib/meta-capi';

const TELECRM_ENTERPRISE_ID = process.env.TELECRM_ENTERPRISE_ID;
const TELECRM_API_TOKEN = process.env.TELECRM_API_TOKEN;
const TELECRM_URL = TELECRM_ENTERPRISE_ID
  ? `https://next-api.telecrm.in/enterprise/${TELECRM_ENTERPRISE_ID}/autoupdatelead`
  : null;

/* The BMI form on /start sends only page_url, so UTM tags and ad click IDs
   (gclid for Google, fbclid for Meta) are read from it when not sent
   separately. The gclid lets a later "Package purchased" be reported back
   to Google Ads (lib/google-ads-conversions.ts). */
function fromPageUrl(pageUrl: unknown, key: string, max = 200): string {
  try {
    return (new URL(String(pageUrl || '')).searchParams.get(key) || '').trim().slice(0, max);
  } catch {
    return '';
  }
}

async function pushToCRM(fields: Record<string, any>) {
  if (!TELECRM_URL || !TELECRM_API_TOKEN) {
    console.log('[Start Lead] TeleCRM not configured - lead not sent');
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
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.error('[Start Lead] TeleCRM rejected request:', res.status, errBody);
      return { ok: false };
    }
    return { ok: true };
  } catch (err) {
    console.error('[Start Lead] TeleCRM push failed:', err);
    return { ok: false };
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      phone,
      bmi,
      bmi_category,
      has_comorbidities,
      eligible,
      source,
      utm_source,
      utm_medium,
      utm_campaign,
      gclid,
      fbclid,
      page_url,
      referrer,
    } = body as Record<string, any>;

    const cleanPhone = (phone || '').toString().replace(/\D/g, '');
    const phoneDigitsOnly = cleanPhone.replace(/^91/, '');
    if (!name?.trim() || !/^[6-9]\d{9}$/.test(phoneDigitsOnly)) {
      return NextResponse.json({ error: 'A valid name and 10-digit mobile number are required' }, { status: 400 });
    }

    // Meta's click ID and the other Meta matching fields for TeleCRM
    // (lib/meta-capi.ts leadMatchFields), which TeleCRM's Meta CAPI templates
    // send with later events. Blank ones are left out.
    // Up to 500 characters: Meta's click IDs often run past 200.
    const fbclidValue = fbclid || fromPageUrl(page_url, 'fbclid', 500);
    const ctx = metaContext(request);
    ctx.fbc = leadFbc(ctx.fbc, fbclidValue) || undefined;

    const result = await pushToCRM({
      name: name.trim(),
      phone: cleanPhone.startsWith('91') ? cleanPhone : `91${phoneDigitsOnly}`,
      bmi: bmi || '',
      bmi_category: bmi_category || '',
      has_comorbidities: has_comorbidities ?? '',
      eligible: eligible ?? '',
      source: source || 'start-bmi-calculator',
      utm_source: utm_source || fromPageUrl(page_url, 'utm_source'),
      utm_medium: utm_medium || fromPageUrl(page_url, 'utm_medium'),
      utm_campaign: utm_campaign || fromPageUrl(page_url, 'utm_campaign'),
      gclid: gclid || fromPageUrl(page_url, 'gclid', 500),
      fbclid: fbclidValue,
      ...leadMatchFields(ctx, name.trim()),
      page_url: page_url || '',
      referrer: referrer || '',
    });

    if (!result.ok) {
      return NextResponse.json({ error: 'Could not save your details. Please try again.' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Start lead error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
