import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "crypto";
import { gscQuery, gscConfigured, dateNDaysAgo, GscRow } from "@/lib/seo-dashboard-gsc";
import {
  KpiCards,
  DayTable,
  WeekTable,
  RowsTable,
  DataCard,
  LegendStrip,
} from "@/components/seo-dashboard/seo-dash-ui";
import DailyChart from "@/components/seo-dashboard/seo-dash-chart";

/**
 * Private, live SEO dashboard at /seo-dashboard.
 * - Username + password sign-in against SEO_DASH_USER / SEO_DASH_PASS (set in
 *   Vercel); a successful sign-in sets an HttpOnly cookie for 30 days.
 * - noindex, not in the sitemap, not linked from anywhere on the site.
 * - Queries the Search Console API on every load (force-dynamic, no-store).
 */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SEO dashboard | Lean Protocol",
  robots: { index: false, follow: false },
};

const COOKIE = "lp_dash_auth";

function expectedToken(): string | null {
  const u = process.env.SEO_DASH_USER;
  const p = process.env.SEO_DASH_PASS;
  if (!u || !p) return null;
  return crypto.createHash("sha256").update(u + "\n" + p).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

async function loginAction(formData: FormData) {
  "use server";
  const u = String(formData.get("username") || "");
  const p = String(formData.get("password") || "");
  const envU = process.env.SEO_DASH_USER;
  const envP = process.env.SEO_DASH_PASS;
  const token = expectedToken();
  if (!envU || !envP || !token || !safeEqual(u, envU) || !safeEqual(p, envP)) {
    redirect("/seo-dashboard?e=1");
  }
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/seo-dashboard",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/seo-dashboard");
}

async function logoutAction() {
  "use server";
  const jar = await cookies();
  jar.delete({ name: COOKIE, path: "/seo-dashboard" });
  redirect("/seo-dashboard");
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ e?: string }>;
}) {
  const { e } = await searchParams;
  const token = expectedToken();
  const jar = await cookies();
  const got = jar.get(COOKIE)?.value || "";
  const signedIn = Boolean(token && got && safeEqual(got, token));

  if (!token) {
    return (
      <Shell>
        <DataCard
          title="One-time setup: the sign-in"
          note="The page is live, but its username and password are not set yet."
        >
          <p className="text-sm text-[#1F302B]">
            In Vercel &rarr; the project &rarr; Settings &rarr; Environment Variables, add
            <b> SEO_DASH_USER</b> and <b>SEO_DASH_PASS</b> (choose them yourself; do not reuse a
            password from anywhere else), then redeploy. This page then shows a sign-in form.
          </p>
        </DataCard>
      </Shell>
    );
  }

  if (!signedIn) {
    return (
      <Shell>
        <div className="mx-auto max-w-sm rounded-2xl border bg-white p-6" style={{ borderColor: "#E3DACB" }}>
          <h2 className="font-serif text-xl text-[#1F302B]">Sign in</h2>
          {e === "1" && (
            <p className="mt-2 text-sm font-bold text-[#C85A42]">Wrong username or password.</p>
          )}
          <form action={loginAction} className="mt-4 space-y-3">
            <input
              type="text"
              name="username"
              placeholder="Username"
              autoComplete="username"
              required
              className="w-full rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-[#1F302B] outline-none focus:border-[#1F302B]"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              autoComplete="current-password"
              required
              className="w-full rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-[#1F302B] outline-none focus:border-[#1F302B]"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#1F302B] px-6 py-3 text-[15px] font-bold text-white"
            >
              Sign in
            </button>
          </form>
          <p className="mt-3 text-xs text-[#5a5f58]">
            Stays signed in for 30 days on this browser.
          </p>
        </div>
      </Shell>
    );
  }

  if (!gscConfigured()) {
    return (
      <Shell onLogout={logoutAction}>
        <DataCard
          title="One-time setup: connect Search Console"
          note="You are signed in, but the page cannot reach Google Search Console yet."
        >
          <ol className="list-decimal space-y-2 pl-5 text-sm text-[#1F302B]">
            <li>
              In Google Cloud Console, create (or pick) a project and enable the
              <b> Google Search Console API</b>.
            </li>
            <li>
              Create a <b>service account</b>, then create a <b>JSON key</b> for it and download it.
            </li>
            <li>
              In Search Console, property https://www.leanprotocol.in/ &rarr; Settings &rarr; Users and
              permissions &rarr; Add user: the service account&apos;s email, permission
              <b> Restricted</b>.
            </li>
            <li>
              In Vercel &rarr; Project &rarr; Settings &rarr; Environment Variables, add
              <b> GSC_CLIENT_EMAIL</b> (the key file&apos;s client_email) and
              <b> GSC_PRIVATE_KEY</b> (the key file&apos;s private_key, pasted whole), then redeploy.
            </li>
          </ol>
        </DataCard>
      </Shell>
    );
  }

  const endDate = dateNDaysAgo(2);
  const startDate = dateNDaysAgo(29);

  let totals: GscRow | null = null;
  let daily: GscRow[] = [];
  let pages: GscRow[] = [];
  let queries: GscRow[] = [];
  let error: string | null = null;
  try {
    const [t, d, p, q] = await Promise.all([
      gscQuery({ startDate, endDate }),
      gscQuery({ startDate, endDate, dimensions: ["date"], rowLimit: 40 }),
      gscQuery({ startDate, endDate, dimensions: ["page"], rowLimit: 50 }),
      gscQuery({ startDate, endDate, dimensions: ["query"], rowLimit: 50 }),
    ]);
    totals = t[0] || null;
    daily = d;
    pages = p;
    queries = q;
  } catch (err) {
    error = err instanceof Error ? err.message : String(err);
  }

  return (
    <Shell onLogout={logoutAction}>
      {error ? (
        <DataCard title="Could not load Search Console data" note="The query failed on this load.">
          <p className="break-all font-mono text-xs text-[#C85A42]">{error}</p>
          <p className="mt-2 text-sm text-[#5a5f58]">
            Reload the page to try again. If it keeps failing, check the two GSC environment
            variables in Vercel and that the service account is still a user on the property.
          </p>
        </DataCard>
      ) : (
        <>
          <KpiCards daily={daily} totals={totals} />
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <DailyChart daily={daily} metric="impressions" title="Impressions per day" />
            <DailyChart daily={daily} metric="clicks" title="Clicks per day" />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <DayTable daily={daily} />
            <WeekTable daily={daily} />
          </div>
          <div className="mt-4">
            <RowsTable
              rows={pages}
              keyLabel="Page"
              title="Pages"
              note={`Top ${pages.length} pages by clicks, ${startDate} to ${endDate}.`}
              stripOrigin
            />
          </div>
          <div className="mt-4">
            <RowsTable
              rows={queries}
              keyLabel="Query"
              title="Keywords"
              note={`Top ${queries.length} queries, ${startDate} to ${endDate}.`}
            />
          </div>
        </>
      )}
      <div className="mt-6">
        <LegendStrip />
      </div>
    </Shell>
  );
}

function Shell({
  children,
  onLogout,
}: {
  children: React.ReactNode;
  onLogout?: (formData: FormData) => Promise<void>;
}) {
  const now = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <main className="min-h-screen bg-[#F1ECE6] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#5a5f58]">
              Lean Protocol &middot; private
            </p>
            <h1 className="mt-1 font-serif text-3xl text-[#1F302B] md:text-4xl">
              Organic search dashboard
            </h1>
            <p className="mb-6 mt-1 text-sm text-[#5a5f58]">
              Live from the Google Search Console API &middot; loaded {now} IST
            </p>
          </div>
          {onLogout && (
            <form action={onLogout}>
              <button
                type="submit"
                className="rounded-full border border-[#1F302B]/20 px-4 py-2 text-xs font-bold text-[#5a5f58]"
              >
                Sign out
              </button>
            </form>
          )}
        </div>
        {children}
      </div>
    </main>
  );
}
