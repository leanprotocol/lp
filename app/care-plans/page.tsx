// app/care-plans/page.tsx
// www.leanprotocol.in/care-plans - doctor-led medical weight loss care plans
// (Lean Start 3 months, Lean Pro 6 months) plus the separate assessment and
// doctor consultation. Same design system as the pro campaign page
// (app/pro), with its own components in components/care-plans.
//
// Plans are read on the server, as on app/programme, so the prices are in the
// first HTML a search engine reads. The browser refreshes them from
// /api/plans?type=CARE_PLAN, so checkout always uses live plans.
// Metadata uses "Rs", never a rupee symbol (HANDOVER s7).

import type { Metadata } from "next";
import { CarePlansPage } from "@/components/care-plans/care-plans-page";
import type { DbPlan } from "@/components/care-plans/care-hero";
import { CARE_PLAN_TYPE } from "@/content/care-plans";
import { prisma } from "@/lib/prisma";

const SITE = "https://www.leanprotocol.in";

// Rebuilt at most every five minutes, so a price change shows without a deploy.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Doctor-Led Medical Weight Loss Care Plans | Lean Protocol",
  description:
    "3 and 6-month care plans with a 60+ parameter blood test, MD doctor consultations, a certified dietitian, a smart scale and Cult Pass Home. Assessment from Rs 1,399.",
  alternates: { canonical: `${SITE}/care-plans` },
};

/* The same query as /api/plans. Any failure returns undefined and the page
   loads plans in the browser instead. */
async function loadInitialPlans(): Promise<DbPlan[] | undefined> {
  try {
    const plans = await prisma.subscriptionPlan.findMany({
      where: { isActive: true, medicationType: CARE_PLAN_TYPE },
      orderBy: [{ displayOrder: "asc" }] as any,
    });
    if (plans.length === 0) return undefined;
    return plans.map((plan: any) => ({
      id: String(plan.id),
      name: String(plan.name),
      price: Number(plan.price),
      originalPrice: plan.originalPrice == null ? null : Number(plan.originalPrice),
      durationDays: Number(plan.durationDays),
    }));
  } catch (err) {
    console.error("[/care-plans] could not read plans on the server", err);
    return undefined;
  }
}

export default async function Page() {
  const initialPlans = await loadInitialPlans();
  return <CarePlansPage initialPlans={initialPlans} />;
}
