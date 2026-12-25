"use client";

/* /medical-assessment/thankyou - the screens after the sign-up form:
   journey (./journey.tsx) -> offer (4-minute timer) -> booked / "you are in".
   Copy and price live in content/medical-assessment.ts.

   WHY THIS IS A /thankyou URL. Meta classifies this domain as a health and
   wellness provider and blocks the Lead standard event. PageView is not
   restricted, so a custom conversion on "URL contains /thankyou" counts
   completed enquiries. The form therefore hands off here with a real page load.

   WHY THE SCREENS DO NOT CHANGE THE URL. They switch in place, without
   history.pushState: Meta can treat a history change as a fresh PageView and
   count one lead several times. Drop-off between screens goes to GA4 and GTM
   as virtual pageviews instead.

   WHY NAME AND PHONE ARE NOT IN THE URL. They come from session storage. Every
   pixel on this page records the URL.

   Pure ASCII: symbols are \u escapes (see ARCHITECTURE.md section 12). */

import { useEffect, useRef, useState } from "react";
import {
  AppButton, Done, GoButton, Header, Icon, MINUS, RUPEE, Screen, TICK,
  trackView, whenReady, type PixelWindow,
} from "../_ui";
import {
  AFTER, APP_URL, BLOOD_TESTS, NEXT_STEPS, OFFER_AMOUNT_INR, OFFER_DISCOUNT_INR, OFFER_PCT_LABEL, OFFER_SECONDS,
  PACK, PACK_TOTAL_INR, TERMS,
} from "../../../content/medical-assessment";
import { JourneyScreen } from "./journey";

const KEY = "lp_ma";
/* goal: the answer to "How much are you planning to lose?" ("5-10 kg"),
   shown on the journey screen. */
type Stored = { name?: string; fullName?: string; phone?: string; goal?: string; eid?: string; fired?: boolean };
type View = "journey" | "offer" | "booked" | "later";

const inr = (n: number) => `${RUPEE}${n.toLocaleString("en-IN")}`;

function loadRazorpay(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as unknown as PixelWindow).Razorpay) { resolve(); return; }
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("The payment window did not load. Check your connection and try again."));
    document.body.appendChild(s);
  });
}

/* The offer clock. It starts the first time the offer opens for this number on
   this device and is kept in local storage, so a refresh does not restart it:
   the 4 minutes are real. */
function offerStart(phone: string): number {
  const k = `lp_ma_offer_${phone || "anon"}`;
  try {
    const saved = Number(localStorage.getItem(k));
    if (saved > 0) return saved;
    const now = Date.now();
    localStorage.setItem(k, String(now));
    return now;
  } catch {
    return Date.now();
  }
}

export default function MedicalAssessmentThankYou() {
  const [data, setData] = useState<Stored | null>(null);
  const [view, setView] = useState<View>("journey");
  const [left, setLeft] = useState(OFFER_SECONDS);
  const [terms, setTerms] = useState(false);
  const [tests, setTests] = useState(false);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [paymentRef, setPaymentRef] = useState("");
  const startRef = useRef(0);

  useEffect(() => {
    let stored: Stored | null = null;
    try {
      stored = JSON.parse(sessionStorage.getItem(KEY) || "null");
    } catch {
      stored = null;
    }
    // Nobody arrives here without submitting. A direct visit or a bookmark goes
    // back to the form, so it cannot pass for a completed enquiry.
    if (!stored) {
      window.location.replace("/medical-assessment");
      return;
    }
    setData({ ...stored, name: stored.name || "friend" });

    // Once per submission. Marked before firing, so a refresh while the pixels
    // are still loading cannot count the same lead twice.
    if (stored.fired) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ ...stored, fired: true }));
    } catch {
      /* storage full or locked: fire anyway, a double count beats none */
    }
    const w = window as unknown as PixelWindow;
    whenReady(() => typeof w.oaiq === "function", () => {
      w.oaiq?.("measure", "lead_created", { type: "customer_action" });
      w.oaiq?.("measure", "page_viewed", { type: "contents" });
    });
    // Suppressed by Meta while the domain is health-restricted. Kept so it
    // starts counting the moment a review lifts the restriction.
    // Same event ID as the server copy of this Lead, so Meta counts it once.
    whenReady(() => typeof w.fbq === "function", () => { w.fbq?.("track", "Lead", {}, stored?.eid ? { eventID: stored.eid } : {}); });
    whenReady(() => typeof w.gtag === "function", () => { w.gtag?.("event", "generate_lead", { currency: "INR" }); });
  }, []);

  /* The countdown, worked out from the start time every second so a phone that
     sleeps or a background tab still shows the right time. */
  useEffect(() => {
    if (view !== "offer" || !data) return;
    if (!startRef.current) startRef.current = offerStart((data.phone || "").replace(/\D/g, ""));
    const tick = () => setLeft(Math.max(0, OFFER_SECONDS - Math.floor((Date.now() - startRef.current) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [view, data]);

  const go = (v: View) => {
    setPayError(null);
    setTerms(false);
    setTests(false);
    setView(v);
    trackView(v, `Medical assessment - ${v}`);
  };

  async function pay() {
    if (paying || !data || left <= 0) return;
    const phone = (data.phone || "").replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setPayError(AFTER.noPhone);
      return;
    }
    const fullName = (data.fullName || data.name || "").trim();
    setPaying(true);
    setPayError(null);
    try {
      const res = await fetch("/api/medical-assessment/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fullName, phone }),
      });
      const order = await res.json().catch(() => ({}));
      if (!res.ok || !order?.success) throw new Error(order?.error || "Could not start payment. Please try again.");

      await loadRazorpay();
      const w = window as unknown as PixelWindow;
      if (!w.Razorpay) throw new Error("The payment window did not load. Please try again.");

      const rzp = new w.Razorpay({
        key: order.keyId,
        currency: order.currency,
        amount: Math.round(order.amount * 100),
        name: "Lean Protocol",
        description: "Starter Pack: blood test, doctor & dietitian consultation and health coach call",
        order_id: order.orderId,
        prefill: { name: fullName, contact: phone },
        theme: { color: "#193231" },
        modal: { ondismiss: () => setPaying(false) },
        handler: async (resp: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          setPaymentRef(resp.razorpay_payment_id);
          try {
            const vr = await fetch("/api/medical-assessment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpayOrderId: resp.razorpay_order_id,
                razorpayPaymentId: resp.razorpay_payment_id,
                razorpaySignature: resp.razorpay_signature,
              }),
            });
            const vd = await vr.json().catch(() => ({}));
            if (!vr.ok || !vd?.success) throw new Error("verify");
            go("booked");
            const pw = window as unknown as PixelWindow;
            whenReady(() => typeof pw.gtag === "function", () => {
              pw.gtag?.("event", "purchase", {
                transaction_id: resp.razorpay_payment_id,
                value: OFFER_AMOUNT_INR,
                currency: "INR",
                items: [{ item_name: "New Year Starter Pack", price: OFFER_AMOUNT_INR, quantity: 1 }],
              });
            });
            whenReady(() => typeof pw.fbq === "function", () => {
              pw.fbq?.("track", "CompleteRegistration", { value: OFFER_AMOUNT_INR, currency: "INR" });
            });
          } catch {
            setPayError(AFTER.verifyFailed);
          } finally {
            setPaying(false);
          }
        },
      });
      rzp.on("payment.failed", (e) => {
        setPayError(e?.error?.description || "Payment failed. No money was taken. Please try again.");
        setPaying(false);
      });
      rzp.open();
    } catch (err) {
      setPayError(err instanceof Error ? err.message : "Could not start payment. Please try again.");
      setPaying(false);
    }
  }

  if (!data) return <div className="rv"><div className="rv-bg" aria-hidden="true" /></div>;
  const firstName = data.name || "friend";
  const live = left > 0;

  return (
    <div className="rv">
      <div className="rv-bg" aria-hidden="true" />
      {view !== "journey" && (
        <Header
          onBack={view === "offer" ? () => go("journey") : undefined}
          chip={view === "offer" ? "YOUR OFFER" : view === "booked" ? "CONFIRMED" : "ALL SET"}
        />
      )}

      {view === "journey" && (
        <JourneyScreen name={firstName} goal={data.goal} onNext={() => go("offer")} />
      )}

      {view === "offer" && (
        <Screen
          key="offer"
          foot={
            live ? (
              <>
                <GoButton onClick={pay} busy={paying} className="rv-pay">
                  {paying ? "Opening secure payment..." : `Offer price ${inr(OFFER_AMOUNT_INR)} only`}
                </GoButton>
                <p style={{ margin: "10px 0 0", textAlign: "center", fontSize: 12, color: "rgba(25,50,49,.6)" }}>
                  By paying you agree to the{" "}
                  <button type="button" className="rv-link" onClick={() => setTerms(true)}>Offer terms</button>.{" "}
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, verticalAlign: -2 }}><Icon name="lock" size={12} /></span>{" "}
                  Secure payment by Razorpay.
                </p>
                {payError && (
                  <p className="rv-err" role="alert">
                    {payError}
                    {paymentRef && <><br />{AFTER.paymentRef}: {paymentRef}</>}
                  </p>
                )}
              </>
            ) : (
              <GoButton onClick={() => go("later")}>Talk to our team</GoButton>
            )
          }
          after={
            <>
              <button
                type="button" className="rv-link" onClick={() => go("later")}
                style={{ display: "block", margin: "2px auto 0", padding: "8px 4px", fontSize: 13.5, fontWeight: 600, color: "rgba(25,50,49,.62)" }}
              >
                Not now, I will wait for your WhatsApp message
              </button>
              <p className="rv-fine" style={{ margin: "10px 0 20px" }}>
                The pack does not include medicines. Medication is decided by a doctor, only if you are eligible. Individual results vary.
              </p>
            </>
          }
        >
          <div className="rv-step">
            <h2 className="rv-h" style={{ marginTop: 6 }}>
              Start your journey <span className="rv-serif" style={{ color: "#2D5A4E" }}>today.</span>
            </h2>
            <OfferCard left={left} />
            <div className="rv-card" style={{ marginTop: 14, overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, background: "#EEF2E4" }}>
                <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: ".1em", color: "#2D5A4E" }}>BLOOD TEST BY OUR<br />DIAGNOSTICS PARTNER</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/lp-assets/logo-redcliffe.png" alt="Redcliffe Labs" style={{ height: 30, width: "auto", objectFit: "contain" }} />
              </div>
              <div style={{ padding: "0 16px" }}>
                {PACK.map((p, i) => (
                  <div key={p.key} style={{ display: "flex", gap: 12, alignItems: "center", padding: "14px 0", borderTop: i ? "1px solid rgba(25,50,49,.07)" : undefined }}>
                    <span style={{ flex: "none", width: 42, height: 42, borderRadius: 14, background: "#EEF2E4", color: "#2D5A4E", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name={p.key === "blood" ? "dropFull" : p.key === "coach" ? "chat" : "steth"} />
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <b style={{ display: "block", fontSize: 14.5, lineHeight: 1.3 }}>{p.title}</b>
                      <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "rgba(25,50,49,.58)", marginTop: 2 }}>
                        {p.body}
                        {p.key === "blood" && (
                          <button type="button" className="rv-info" onClick={() => setTests(true)} aria-label="See the tests in this blood test">
                            i
                          </button>
                        )}
                      </span>
                    </div>
                    <div style={{ flex: "none", textAlign: "right" }}>
                      <b style={{ display: "block", fontSize: 15 }}>{inr(p.price)}</b>
                      <span style={{ display: "block", fontSize: 9.5, fontWeight: 800, letterSpacing: ".06em", color: "#2D7A52", marginTop: 3 }}>{TICK} INCLUDED</span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "13px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px dashed rgba(25,50,49,.16)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 14 }}>
                  <span style={{ color: "#C9A84C", display: "flex" }}><Icon name="spark" size={18} /></span>Total value
                </span>
                <b style={{ fontSize: 18 }}>{inr(PACK_TOTAL_INR)}</b>
              </div>
            </div>
            <div className="rv-card" style={{ marginTop: 12, padding: "4px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", fontSize: 15, color: "rgba(25,50,49,.72)" }}>
                <span>Your special offer</span><b style={{ color: "#2D7A52" }}>{MINUS}{inr(OFFER_DISCOUNT_INR)}</b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderTop: "1px dashed rgba(25,50,49,.16)", fontSize: 15, color: "rgba(25,50,49,.72)" }}>
                <span>Your final price</span>
                <b style={{ color: "#193231", fontSize: 24, letterSpacing: "-.02em", lineHeight: 1 }}>{inr(OFFER_AMOUNT_INR)}</b>
              </div>
            </div>
          </div>
        </Screen>
      )}

      {view === "booked" && (
        <Screen key="booked" foot={<AppButton href={APP_URL} />}>
          <Done head={<>Congratulations, <span className="rv-serif" style={{ color: "#2D5A4E" }}>your booking is confirmed.</span></>} body={AFTER.bookedBody}>
            <div className="rv-card" style={{ marginTop: 22, padding: "10px 18px", textAlign: "left" }}>
              <div className="rv-eye" style={{ paddingTop: 8 }}>What happens next</div>
              {NEXT_STEPS.map((s, i) => (
                <div key={s.title} style={{ display: "flex", gap: 14, padding: "12px 0" }}>
                  <div style={{ flex: "none", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <span
                      style={{
                        width: 30, height: 30, borderRadius: "50%", background: i === 0 ? "#193231" : "#EEF2E4",
                        color: i === 0 ? "#C8D9A7" : "#2D5A4E", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800,
                      }}
                    >
                      {i + 1}
                    </span>
                    {i < NEXT_STEPS.length - 1 && <span style={{ width: 2, flex: 1, minHeight: 18, marginTop: 4, background: "rgba(25,50,49,.12)" }} />}
                  </div>
                  <div>
                    <b style={{ display: "block", fontSize: 15 }}>{s.title}</b>
                    <span style={{ display: "block", fontSize: 13, lineHeight: 1.45, color: "rgba(25,50,49,.6)", marginTop: 2 }}>{s.body}</span>
                  </div>
                </div>
              ))}
            </div>
            {paymentRef && (
              <p className="rv-fine">{AFTER.paymentRef}: {paymentRef}</p>
            )}
          </Done>
        </Screen>
      )}

      {view === "later" && (
        <Screen key="later" foot={<AppButton href={APP_URL} />}>
          <Done head={<>You are in, <span className="rv-serif" style={{ color: "#2D5A4E" }}>{firstName}.</span></>} body={AFTER.laterBody} />
        </Screen>
      )}

      {tests && view === "offer" && (
        <>
          <div className="rv-sheet-dim" aria-hidden="true" onClick={() => setTests(false)} />
          <div className="rv-sheet" role="dialog" aria-modal="true" aria-label="Tests in your blood test">
            <div aria-hidden="true" style={{ width: 44, height: 4, borderRadius: 4, background: "rgba(25,50,49,.18)", margin: "0 auto 18px" }} />
            <div className="rv-eye">Advanced blood test at home</div>
            <h2 className="rv-h" style={{ fontSize: 21, marginTop: 6 }}>75+ parameters in {BLOOD_TESTS.length} tests</h2>
            <p className="rv-p" style={{ fontSize: 13, marginTop: 6 }}>All from one blood sample, collected at your home by Redcliffe Labs.</p>
            <ul style={{ listStyle: "none", margin: "12px 0 0", padding: 0 }}>
              {BLOOD_TESTS.map((t, i) => (
                <li
                  key={t.name}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 0", borderTop: i ? "1px solid rgba(25,50,49,.07)" : undefined }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "none", width: 24, height: 24, borderRadius: "50%", background: "#EEF2E4", color: "#2D5A4E",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800,
                    }}
                  >
                    {TICK}
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <b style={{ display: "block", fontSize: 14, lineHeight: 1.3, color: "#193231" }}>{t.name}</b>
                    <span style={{ display: "block", fontSize: 12, lineHeight: 1.4, color: "rgba(25,50,49,.58)" }}>{t.about}</span>
                  </span>
                </li>
              ))}
            </ul>
            <button type="button" className="rv-btn rv-go" onClick={() => setTests(false)} style={{ marginTop: 14 }}>Got it</button>
          </div>
        </>
      )}

      {terms && view === "offer" && (
        <>
          <div className="rv-sheet-dim" aria-hidden="true" onClick={() => setTerms(false)} />
          <div className="rv-sheet" role="dialog" aria-modal="true" aria-label="Offer terms and conditions">
            <div aria-hidden="true" style={{ width: 44, height: 4, borderRadius: 4, background: "rgba(25,50,49,.18)", margin: "0 auto 18px" }} />
            <h2 className="rv-h" style={{ fontSize: 21 }}>Offer terms</h2>
            <ul style={{ listStyle: "none", margin: "14px 0 0", padding: 0, display: "grid", gap: 11 }}>
              {TERMS.map((t) => (
                <li key={t.title} style={{ display: "flex", gap: 10, fontSize: 13, lineHeight: 1.5, color: "rgba(25,50,49,.72)" }}>
                  <span aria-hidden="true" style={{ flex: "none", width: 7, height: 7, borderRadius: "50%", background: "#C9A84C", marginTop: 7 }} />
                  <span><b style={{ color: "#193231" }}>{t.title}:</b> {t.body}</span>
                </li>
              ))}
            </ul>
            <a
              className="rv-btn rv-ghost" href="/medical-assessment/privacy" target="_blank" rel="noopener noreferrer"
              style={{ marginTop: 16, minHeight: 50, justifyContent: "space-between", padding: "0 16px", fontSize: 14.5 }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ display: "flex", color: "#2D5A4E" }}><Icon name="shield" size={18} /></span>Privacy Policy
              </span>
              <span aria-hidden="true" style={{ display: "flex", color: "#2D5A4E" }}><Icon name="arrow" size={18} sw={2.2} /></span>
            </a>
            <button type="button" className="rv-btn rv-go" onClick={() => setTerms(false)} style={{ marginTop: 10 }}>Got it</button>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- the offer card: price and countdown ---------- */

function OfferCard({ left }: { left: number }) {
  const live = left > 0;
  const mm = Math.floor(left / 60);
  const ss = left % 60;

  return (
    <div className="rv-dark" style={{ position: "relative", marginTop: 16, padding: "20px 20px 0" }}>
      <span aria-hidden="true" style={{ position: "absolute", inset: 0, borderRadius: 24, overflow: "hidden", pointerEvents: "none" }}>
        <span style={{ position: "absolute", right: -50, top: -50, width: 170, height: 170, borderRadius: "50%", border: "1px solid rgba(200,217,167,.22)" }} />
      </span>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, fontWeight: 800, color: "#C8D9A7" }}>Today you pay</span>
        <span className="rv-chip" style={{ background: "#C9A84C", color: "#193231", fontSize: 11, letterSpacing: ".08em" }}>{OFFER_PCT_LABEL}</span>
      </div>
      <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 12 }}>
        <span style={{ fontWeight: 800, fontSize: 56, letterSpacing: "-.05em", lineHeight: 1 }}>{inr(OFFER_AMOUNT_INR)}</span>
        <s style={{ fontSize: 18, fontWeight: 700, color: "#A8BEB7", textDecorationThickness: 2 }}>{inr(PACK_TOTAL_INR)}</s>
      </div>
      <div aria-hidden="true" style={{ position: "relative", margin: "18px -20px 0", borderTop: "2px dashed rgba(200,217,167,.3)" }}>
        <span style={{ position: "absolute", left: -12, top: -13, width: 24, height: 24, borderRadius: "50%", background: "#DEDACB" }} />
        <span style={{ position: "absolute", right: -12, top: -13, width: 24, height: 24, borderRadius: "50%", background: "#DEDACB" }} />
      </div>
      <div style={{ padding: "14px 0 16px" }}>
        {live ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 700, color: "#C8D9A7" }}>
              <span style={{ display: "flex" }}><Icon name="clock" size={20} /></span>Offer ends in
            </span>
            <span
              role="timer" aria-label={`Offer ends in ${mm} minutes ${ss} seconds`}
              style={{ background: "#C8D9A7", color: "#193231", borderRadius: 12, padding: "8px 14px", fontSize: 26, fontWeight: 800, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}
            >
              0{mm}:{ss < 10 ? "0" : ""}{ss}
            </span>
          </div>
        ) : (
          <div style={{ fontSize: 14, fontWeight: 700, color: "#F9F7F2" }}>This 4-minute offer has ended</div>
        )}
      </div>
    </div>
  );
}
