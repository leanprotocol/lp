"use client";

// components/assessment/assessment-page.tsx
// Orchestrator for /assessment, the Rs 1,699 medical assessment page.
//
// Leads and payment, as agreed for this page:
//   - 4 s after the page opens, a corner pop-up asks for name and mobile
//     (once per visit; closing it means it does not come back). Sending it
//     creates the lead in TeleCRM straight away (/api/assessment/lead,
//     source "assessment-1699-popup"), then offers to book.
//   - Every Book button: if we do not have the visitor's details yet, step 1
//     asks for them and sends the lead (source "assessment-1699-book"); then
//     Razorpay Checkout opens. If the pop-up already has them, Razorpay opens
//     straight away - they are never asked twice. Details are kept for the
//     browser session, so a refresh does not ask again.
//   - Payment: /api/assessment/order prices the order on the server,
//     /api/assessment/verify checks the signature and marks the lead's coach
//     call payment "Paid". Failed attempts are not written to the CRM. The
//     Razorpay webhook repeats the "Paid" update as a safety net.

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/hooks/use-toast";
import {
  ASSESSMENT_ORDER_SOURCE,
  ASSESSMENT_PLAN_LABEL,
  LEAD_SOURCE_BOOK,
  LEAD_SOURCE_POPUP,
  moreGoogleReviews,
  POPUP_DELAY_MS,
  type LeadSource,
} from "@/content/assessment";
import { CareGoogleReviews } from "@/components/care-plans/care-google-reviews";
import {
  AssessmentFooter,
  AssessmentHeader,
  AssessmentHero,
  BookSection,
  ExplainerVideo,
  FaqSection,
  PartnersSection,
  ReviewsCta,
  ResultsSection,
  StepsSection,
  StickyBar,
  TrustStrip,
} from "./assessment-sections";
import { DetailsModal, LeadPopup, PaidModal, type Lead } from "./lead-forms";
import "./assessment.css";
import { newLeadEventId } from "@/lib/meta-pixel";

const LEAD_KEY = "lp_assessment_lead";
const POP_KEY = "lp_assessment_pop_closed";

type RzpResponse = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type RzpInstance = { open: () => void };
type RzpWindow = Window & {
  Razorpay?: new (options: Record<string, unknown>) => RzpInstance;
  gtag?: (...a: unknown[]) => void;
  fbq?: (...a: unknown[]) => void;
};

function loadRazorpay(): Promise<void> {
  return new Promise((resolve, reject) => {
    const w = window as RzpWindow;
    if (w.Razorpay) return resolve();
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    const s = existing ?? document.createElement("script");
    s.addEventListener("load", () => resolve());
    s.addEventListener("error", () => reject(new Error("The payment window did not load. Check your connection and try again.")));
    if (!existing) {
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.async = true;
      document.body.appendChild(s);
    }
  });
}

function readAttribution(): Record<string, string> {
  const q = new URLSearchParams(window.location.search);
  const pick = (k: string) => q.get(k) || "";
  return {
    utm_source: pick("utm_source"),
    utm_medium: pick("utm_medium"),
    utm_campaign: pick("utm_campaign"),
    utm_content: pick("utm_content"),
    utm_term: pick("utm_term"),
    campaign_id: pick("campaign_id"),
    gclid: pick("gclid"),
    fbclid: pick("fbclid"),
    page_url: window.location.href.slice(0, 1000),
    referrer: document.referrer.slice(0, 500),
  };
}

const session = {
  get(key: string): string | null {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {}
  },
};

function track(fn: (w: RzpWindow) => void) {
  try {
    fn(window as RzpWindow);
  } catch {}
}

/* Details given earlier in this browser session, so nobody is asked twice.
   Nothing on the page renders from this until a form or checkout opens, so the
   server (no sessionStorage) and the first client render match. */
function savedLead(): Lead | null {
  if (typeof window === "undefined") return null;
  try {
    const l = JSON.parse(session.get(LEAD_KEY) || "null") as Lead | null;
    return l?.name && /^[6-9]\d{9}$/.test(l.phone) ? l : null;
  } catch {
    return null;
  }
}

export function AssessmentPage() {
  const [lead, setLead] = useState<Lead | null>(savedLead);
  const [popup, setPopup] = useState<"hidden" | "open" | "thanks">("hidden");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState<{ lead: Lead; paymentId: string } | null>(null);

  const attribution = useRef<Record<string, string>>({});
  /* Read inside the 4 s timer and the checkout, which outlive the render
     they were set up in. */
  const live = useRef({ lead, detailsOpen, paying });
  useEffect(() => {
    live.current = { lead, detailsOpen, paying };
  });

  useEffect(() => {
    attribution.current = readAttribution();
    if (session.get(POP_KEY)) return;
    const t = window.setTimeout(() => {
      const s = live.current;
      if (!s.lead && !s.detailsOpen && !s.paying) setPopup("open");
    }, POPUP_DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  const closePopup = useCallback(() => {
    setPopup("hidden");
    session.set(POP_KEY, "1");
  }, []);

  useEffect(() => {
    if (popup === "hidden" || detailsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popup, detailsOpen, closePopup]);

  /* Sends the lead to TeleCRM. Returns an error to show, or null. */
  const sendLead = useCallback(async (l: Lead, source: LeadSource): Promise<string | null> => {
    setSending(true);
    try {
      // One ID for this lead, shared by the browser Lead and the server copy
      // sent to Meta by /api/assessment/lead, so Meta counts it once.
      const metaEventId = newLeadEventId();
      const res = await fetch("/api/assessment/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: l.name, phone: l.phone, source, ...attribution.current, meta_event_id: metaEventId }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d?.success) return d?.error || "Could not save your details. Please try again.";
      setLead(l);
      session.set(LEAD_KEY, JSON.stringify(l));
      track((w) => w.fbq?.("track", "Lead", {}, { eventID: metaEventId }));
      track((w) => w.gtag?.("event", "generate_lead", { form: source }));
      return null;
    } catch {
      return "Could not save your details. Check your connection and try again.";
    } finally {
      setSending(false);
    }
  }, []);

  /* Set at once, so a quick double tap cannot open two checkouts. */
  const inFlight = useRef(false);

  const pay = useCallback(async (l: Lead) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setPaying(true);
    const done = () => {
      inFlight.current = false;
      setPaying(false);
    };
    try {
      const r = await fetch("/api/assessment/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: l.name, phone: l.phone }),
      });
      const order = await r.json().catch(() => ({}));
      if (!r.ok || !order?.success) throw new Error(order?.error || "Could not start payment. Please try again.");
      await loadRazorpay();
      const W = window as RzpWindow;
      if (!W.Razorpay) throw new Error("The payment window did not load. Please try again.");

      const rzp = new W.Razorpay({
        key: order.keyId,
        amount: order.amount * 100,
        currency: "INR",
        order_id: order.orderId,
        name: "Lean Protocol",
        description: ASSESSMENT_PLAN_LABEL,
        prefill: { name: l.name, contact: `+91${l.phone}` },
        notes: { source: ASSESSMENT_ORDER_SOURCE },
        theme: { color: "#193231" },
        modal: { ondismiss: done },
        handler: async (resp: RzpResponse) => {
          try {
            const v = await fetch("/api/assessment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpayOrderId: resp.razorpay_order_id,
                razorpayPaymentId: resp.razorpay_payment_id,
                razorpaySignature: resp.razorpay_signature,
              }),
            });
            const d = await v.json().catch(() => ({}));
            if (!v.ok || !d?.success) throw new Error("verify");
            track((w) => w.gtag?.("event", "purchase", { transaction_id: resp.razorpay_payment_id, value: order.amount, currency: "INR" }));
            track((w) => w.fbq?.("track", "Purchase", { value: order.amount, currency: "INR" }));
            setPaid({ lead: l, paymentId: resp.razorpay_payment_id });
          } catch {
            toast({
              title: "Payment received, confirmation pending",
              description: `Please do not pay again. Our team will confirm shortly, or email support@leanprotocol.in with reference ${resp.razorpay_payment_id}.`,
            });
          } finally {
            done();
          }
        },
      });

      /* A failed attempt is not sent anywhere: Razorpay keeps its window
         open so the buyer can retry, and the lead already exists. */
      rzp.open();
    } catch (e) {
      done();
      toast({
        title: "Could not open the payment window",
        description: e instanceof Error ? e.message : "Please try again.",
      });
    }
  }, []);

  /* Every Book button. */
  const book = useCallback(() => {
    if (popup !== "hidden") closePopup();
    if (lead) void pay(lead);
    else setDetailsOpen(true);
  }, [popup, lead, pay, closePopup]);

  const submitPopup = useCallback(
    async (l: Lead) => {
      const err = await sendLead(l, LEAD_SOURCE_POPUP);
      if (!err) {
        setPopup("thanks");
        session.set(POP_KEY, "1");
      }
      return err;
    },
    [sendLead]
  );

  const submitDetails = useCallback(
    async (l: Lead) => {
      const err = await sendLead(l, LEAD_SOURCE_BOOK);
      if (!err) {
        setDetailsOpen(false);
        void pay(l);
      }
      return err;
    },
    [sendLead, pay]
  );

  const busy = paying || sending;

  return (
    <div className="ap">
      <AssessmentHeader onBook={book} busy={busy} />
      <main>
        <AssessmentHero onBook={book} busy={busy} />
        <TrustStrip />
        <ExplainerVideo />
        <StepsSection />
        <ResultsSection />
        <PartnersSection />
        <BookSection onBook={book} busy={busy} />
        {/* The care-plans reviews, every card shown at once; then a booking button. */}
        <div className="ap-reviews">
          <CareGoogleReviews list extra={moreGoogleReviews} />
          <ReviewsCta onBook={book} busy={busy} />
        </div>
        <FaqSection />
      </main>
      <AssessmentFooter />
      <StickyBar onBook={book} busy={busy} />

      {popup !== "hidden" && !detailsOpen && !paid && (
        <LeadPopup
          lead={lead}
          thanks={popup === "thanks"}
          busy={busy}
          onSubmit={submitPopup}
          onBook={() => {
            setPopup("hidden");
            if (lead) void pay(lead);
          }}
          onClose={closePopup}
        />
      )}
      {detailsOpen && (
        <DetailsModal initial={lead} busy={busy} onSubmit={submitDetails} onClose={() => setDetailsOpen(false)} />
      )}
      {paid && <PaidModal lead={paid.lead} paymentId={paid.paymentId} onClose={() => setPaid(null)} />}
    </div>
  );
}
