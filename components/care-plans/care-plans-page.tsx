"use client";

// components/care-plans/care-plans-page.tsx
// Orchestrator for /care-plans (non-GLP-1 medical weight loss care plans).
// Mirrors components/campaign/campaign-page.tsx:
//   - plans from /api/plans?type=CARE_PLAN (server-read initial plans when
//     the route supplies them), never hardcoded prices
//   - optional ?ref= affiliate cookie (90 days) + click tracking
//   - /api/user/me auth check; signed-in buyers go straight to Razorpay,
//     everyone else gives a name and number in QuickStartModal first
//   - checkout by DB plan id through hooks/use-razorpay-checkout.ts, so the
//     purchase lands in Subscription + Payment and shows in Admin like any
//     other plan
//
// Every tile (Lean Start, Lean Pro, assessment, doctor consultation) is a paid
// SubscriptionPlan row. The CARE_PLAN rows set allowMultiplePurchase, so a
// member who bought the assessment can then buy a care plan.

import { useEffect, useMemo, useState } from "react";
import QuickStartModal from "@/components/campaign/quick-start-modal";
import { CampaignHeader } from "@/components/campaign/campaign-header";
import { PressStrip } from "@/components/campaign/proof-sections";
import { useRazorpayCheckout } from "@/hooks/use-razorpay-checkout";
import { CARE_PLAN_TYPE, careKeyOf, tiles } from "@/content/care-plans";
import { CareHero, type DbPlan, type CareSelection } from "./care-hero";
import { CareHow } from "./care-how";
import { CareProtocolGraphic } from "./care-protocol-graphic";
import { CareExplainerVideo } from "./care-explainer-video";
import {
  CareProofSection,
  ExplainerSection,
  StoriesSection,
  ExpertsSection,
  AssessmentSection,
  FaqSection,
  FinalCta,
  CareFooter,
  CareStickyBar,
} from "./care-sections";

const inr = (n: number) => "\u20B9" + Math.round(n).toLocaleString("en-IN");

const assessFallback = tiles.find((t) => t.key === "assess")!.fallbackPrice;

interface CarePlansPageProps {
  /** Plans read on the server (app/care-plans/page.tsx). The browser still
   *  refreshes them from /api/plans, so checkout always uses live plans. */
  initialPlans?: DbPlan[];
}

export function CarePlansPage({ initialPlans }: CarePlansPageProps) {
  const [plans, setPlans] = useState<DbPlan[]>(initialPlans ?? []);
  const [plansLoading, setPlansLoading] = useState(!initialPlans);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showQuickStart, setShowQuickStart] = useState(false);
  const [pendingPlanId, setPendingPlanId] = useState<string | null>(null);
  const [sel, setSel] = useState<CareSelection | null>(null);
  const { openCheckout, isLoading: isCheckoutLoading } = useRazorpayCheckout();

  // Affiliate cookie + click tracking from ?ref=. No ref, no cookie write.
  useEffect(() => {
    let ref = "";
    try {
      ref = new URLSearchParams(window.location.search).get("ref") || "";
    } catch {}
    if (!ref) return;
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 90);
    document.cookie =
      "affiliate_ref=" +
      ref +
      "; path=/; domain=.leanprotocol.in; expires=" +
      expiry.toUTCString() +
      "; SameSite=Lax";
    fetch("/api/affiliate/track-click", {
      method: "POST",
      body: JSON.stringify({ ref }),
      headers: { "Content-Type": "application/json" },
    }).catch(console.error);
  }, []);

  // Plans + auth check
  useEffect(() => {
    fetch("/api/plans?type=" + CARE_PLAN_TYPE)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setPlans(data.plans as DbPlan[]);
      })
      .catch(console.error)
      .finally(() => setPlansLoading(false));

    fetch("/api/user/me?optional=1")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.user) setIsLoggedIn(true);
      })
      .catch(console.error);
  }, []);

  const handleBuyNow = (planId: string) => {
    if (!planId) return;
    if (isLoggedIn) {
      openCheckout(planId);
    } else {
      setPendingPlanId(planId);
      setShowQuickStart(true);
    }
  };

  const handleQuickStartReady = () => {
    setShowQuickStart(false);
    if (pendingPlanId) {
      openCheckout(pendingPlanId);
      setPendingPlanId(null);
    }
  };

  const assessPlan = useMemo(
    () => plans.find((p) => careKeyOf(p) === "assess"),
    [plans]
  );
  const bookAssessment = () => assessPlan && handleBuyNow(assessPlan.id);
  const assessPrice = inr(assessPlan ? assessPlan.price : assessFallback);
  const assessWas =
    assessPlan?.originalPrice && assessPlan.originalPrice > assessPlan.price
      ? inr(assessPlan.originalPrice)
      : null;

  const stickyCta =
    sel?.key === "assess"
      ? "Book assessment"
      : sel?.key === "consult"
        ? "Book consultation"
        : "Get started now";

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1C2B22]">
      <CampaignHeader />

      <CareHero
        dbPlans={plans}
        plansLoading={plansLoading}
        onBuyNow={handleBuyNow}
        isCheckoutLoading={isCheckoutLoading}
        onSelectedChange={setSel}
      />

      <CareExplainerVideo />

      <CareProtocolGraphic />

      <PressStrip />
      <CareProofSection />
      <CareHow />
      <ExplainerSection />
      <StoriesSection />
      <ExpertsSection />
      <AssessmentSection
        price={assessPrice}
        was={assessWas}
        onBook={bookAssessment}
        disabled={isCheckoutLoading || !assessPlan}
      />
      <FaqSection />
      <FinalCta onBook={bookAssessment} disabled={isCheckoutLoading || !assessPlan} />
      <CareFooter />

      {sel && (
        <CareStickyBar
          label={sel.label}
          price={sel.price}
          planId={sel.planId}
          cta={stickyCta}
          onBuyNow={handleBuyNow}
          isCheckoutLoading={isCheckoutLoading}
        />
      )}

      <QuickStartModal
        isOpen={showQuickStart}
        onClose={() => setShowQuickStart(false)}
        onReady={handleQuickStartReady}
      />
    </div>
  );
}
