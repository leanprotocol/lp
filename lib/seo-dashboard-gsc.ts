/**
 * Server-side Google Search Console client for /seo-dashboard.
 *
 * Auth: a Google Cloud service account (read-only Search Console scope),
 * signed JWT -> access token, no npm dependency - node:crypto signs RS256.
 * Env vars (set in Vercel, never committed):
 *   GSC_CLIENT_EMAIL  - the service account's client_email
 *   GSC_PRIVATE_KEY   - the service account's private_key (paste as-is)
 *   SEO_DASHBOARD_KEY - the secret that gates the /seo-dashboard page
 * The service account's email must be added as a Restricted user on the
 * Search Console property https://www.leanprotocol.in/.
 */

import crypto from "crypto";

const SITE = "https://www.leanprotocol.in/";
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

export type GscRow = {
  keys?: string[];
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};

let cached: { token: string; exp: number } | null = null;

function b64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function gscConfigured(): boolean {
  return Boolean(process.env.GSC_CLIENT_EMAIL && process.env.GSC_PRIVATE_KEY);
}

async function getToken(): Promise<string> {
  const email = process.env.GSC_CLIENT_EMAIL;
  const rawKey = process.env.GSC_PRIVATE_KEY;
  if (!email || !rawKey) {
    throw new Error("GSC_CLIENT_EMAIL / GSC_PRIVATE_KEY are not set");
  }
  const now = Math.floor(Date.now() / 1000);
  if (cached && cached.exp > now + 60) return cached.token;

  const key = rawKey.replace(/\\n/g, "\n");
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({ iss: email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 })
  );
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(header + "." + claims);
  const signature = b64url(signer.sign(key));
  const jwt = header + "." + claims + "." + signature;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Token request failed: " + res.status + " " + (await res.text()).slice(0, 300));
  }
  const data = await res.json();
  cached = { token: data.access_token, exp: now + (data.expires_in || 3600) };
  return cached.token;
}

export async function gscQuery(body: {
  startDate: string;
  endDate: string;
  dimensions?: string[];
  rowLimit?: number;
}): Promise<GscRow[]> {
  const token = await getToken();
  const url =
    "https://www.googleapis.com/webmasters/v3/sites/" +
    encodeURIComponent(SITE) +
    "/searchAnalytics/query";
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("GSC query failed: " + res.status + " " + (await res.text()).slice(0, 300));
  }
  const data = await res.json();
  return (data.rows as GscRow[]) || [];
}

/* n days before today, as YYYY-MM-DD (UTC). GSC data finalizes about 2 days
   behind, so the dashboard's window ends at today minus 2. */
export function dateNDaysAgo(n: number): string {
  return new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
}
