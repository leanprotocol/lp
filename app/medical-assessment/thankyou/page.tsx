"use client";

/* /medical-assessment/thankyou - the screens after the sign-up form:
   journey map -> New Year offer (4-minute timer) -> booked / "you are in".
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
  AppButton, ConfettiBurst, Done, GoButton, Header, Icon, MINUS, NewYearLayer, RUPEE, Screen, TICK,
  trackView, whenReady, type PixelWindow,
} from "../_ui";
import {
  AFTER, APP_URL, BLOOD_TESTS, NEXT_STEPS, OFFER_AMOUNT_INR, OFFER_DISCOUNT_INR, OFFER_PCT_LABEL, OFFER_SECONDS,
  PACK, PACK_TOTAL_INR, TERMS,
} from "../../../content/medical-assessment";

const KEY = "lp_ma";
type Stored = { name?: string; fullName?: string; phone?: string; fired?: boolean };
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
    whenReady(() => typeof w.fbq === "function", () => { w.fbq?.("track", "Lead"); });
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
        description: "New Year Starter Pack: blood test, doctor and dietitian",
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
      <NewYearLayer />
      <Header
        onBack={view === "offer" ? () => go("journey") : undefined}
        chip={view === "journey" ? "YOUR JOURNEY" : view === "offer" ? "NEW YEAR OFFER" : view === "booked" ? "CONFIRMED" : "ALL SET"}
      />

      {view === "journey" && (
        <Screen key="journey" foot={<GoButton onClick={() => go("offer")}>Continue to my assessment</GoButton>}>
          <div className="rv-step">
            <div className="rv-eye" style={{ marginTop: 6 }}>Your journey</div>
            <h2 className="rv-h" style={{ marginTop: 6 }}>
              {firstName}, you{"\u2019"}re at <span className="rv-serif" style={{ color: "#2D5A4E" }}>step 2.</span>
            </h2>
            <JourneyMap />
          </div>
        </Screen>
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
                      <Icon name={p.key === "blood" ? "dropFull" : "steth"} />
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
            <h2 className="rv-h" style={{ fontSize: 21 }}>New Year offer terms</h2>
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

/* ---------- the New Year offer card: price, countdown, burning gold border ---------- */

/* The border is one rounded-rectangle path in a 350x210 box stretched to the
   card. The sparkler is placed from the same geometry, so the two stay
   together on every browser. It was lit at the bottom centre (64% along the
   outline, measured clockwise from the top-left) and burns clockwise; when the
   timer starts a fifth has already burnt, and the rest (the fuse) burns away
   with the timer. */
const BORDER = "M24 2H326A22 22 0 0 1 348 24V186A22 22 0 0 1 326 208H24A22 22 0 0 1 2 186V24A22 22 0 0 1 24 2Z";

function tipXY(f: number): [number, number] {
  const W = 350, H = 210, a = 2, r = 22, q = (Math.PI * r) / 2;
  type Seg = [0, number, number, number, number, number] | [1, number, number, number, number];
  const segs: Seg[] = [
    [0, a + r, a, 1, 0, W - 2 * a - 2 * r], [1, W - a - r, a + r, -Math.PI / 2, q], [0, W - a, a + r, 0, 1, H - 2 * a - 2 * r],
    [1, W - a - r, H - a - r, 0, q], [0, W - a - r, H - a, -1, 0, W - 2 * a - 2 * r], [1, a + r, H - a - r, Math.PI / 2, q],
    [0, a, H - a - r, 0, -1, H - 2 * a - 2 * r], [1, a + r, a + r, Math.PI, q],
  ];
  const lenOf = (g: Seg) => (g[0] ? g[4] : (g as [0, number, number, number, number, number])[5]);
  const P = segs.reduce((n, g) => n + lenOf(g), 0);
  let d = ((((f % 100) + 100) % 100) / 100) * P;
  for (const g of segs) {
    const len = lenOf(g);
    if (d <= len) {
      return g[0]
        ? [g[1] + r * Math.cos(g[3] + d / r), g[2] + r * Math.sin(g[3] + d / r)]
        : [g[1] + g[3] * d, g[2] + g[4] * d];
    }
    d -= len;
  }
  return [a + r, a];
}

/* Sparkler: [angle deg, travel A|B|C, duration s, delay s, length px] */
const SPARKS: [number, string, number, number, number][] = [
  [-1, "C", 0.61, -0.52, 15],
  [14, "C", 0.4, -0.53, 15],
  [30, "A", 0.37, -0.2, 9],
  [42, "C", 0.54, -0.39, 15],
  [62, "C", 0.58, -0.43, 9],
  [74, "A", 0.36, -0.13, 11],
  [84, "B", 0.44, -0.39, 11],
  [97, "C", 0.43, -0.0, 9],
  [110, "B", 0.47, -0.36, 9],
  [128, "B", 0.58, -0.34, 9],
  [132, "A", 0.47, -0.56, 15],
  [146, "A", 0.61, -0.0, 11],
  [172, "A", 0.49, -0.65, 15],
  [179, "C", 0.54, -0.51, 13],
  [192, "B", 0.45, -0.64, 9],
  [203, "C", 0.37, -0.04, 15],
  [217, "C", 0.4, -0.34, 11],
  [234, "B", 0.38, -0.28, 11],
  [242, "C", 0.44, -0.58, 11],
  [259, "C", 0.55, -0.07, 11],
  [273, "B", 0.34, -0.4, 13],
  [289, "A", 0.37, -0.38, 11],
  [298, "B", 0.46, -0.3, 15],
  [323, "A", 0.62, -0.12, 11],
  [330, "A", 0.6, -0.16, 11],
  [341, "C", 0.64, -0.13, 15],
];
/* Crackle pops: [left, top, size, duration s, delay s] */
const POPS: [number, number, number, number, number][] = [
  [15.4, -16.9, 3, 0.62, -0.09],
  [-18.5, -3.3, 4, 0.75, -0.33],
  [8.7, -21.8, 3, 0.57, -0.15],
  [13.0, 13.2, 3, 0.71, -0.52],
  [-7.4, 26.0, 4, 0.53, -0.01],
  [-15.5, 7.2, 3, 0.47, -0.24],
  [10.6, 6.4, 3, 0.63, -0.28],
  [-26.2, -17.3, 4, 0.64, -0.3],
  [10.0, -4.9, 4, 0.7, -0.41],
  [-14.1, 25.7, 3, 0.48, -0.46],
  [18.5, -16.8, 4, 0.73, -0.67],
];
/* Falling embers: [path A|B, duration s, delay s] */
const EMBERS: [string, number, number][] = [
  ["A", 0.86, -0.79],
  ["B", 1.11, -1.0],
  ["A", 0.89, -0.91],
  ["B", 1.09, -0.66],
  ["A", 0.98, -0.44],
  ["B", 0.96, -0.7],
  ["A", 0.74, -0.74],
];

function OfferCard({ left }: { left: number }) {
  const live = left > 0;
  const fuse = (80 * left) / OFFER_SECONDS;
  const flame = 164 - fuse;
  const [tx, ty] = tipXY(flame);
  const mm = Math.floor(left / 60);
  const ss = left % 60;
  const hidden = live ? "visible" : "hidden";

  return (
    <div className="rv-dark" style={{ position: "relative", marginTop: 16, padding: "20px 20px 0" }}>
      <svg
        aria-hidden="true" viewBox="0 0 350 210" preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none", filter: "drop-shadow(0 0 3px rgba(233,196,106,.7))" }}
      >
        <path d={BORDER} fill="none" stroke="rgba(201,168,76,.16)" strokeWidth="4" />
        <path
          d={BORDER} fill="none" stroke="#C9A84C" strokeWidth="4" pathLength={100}
          style={{
            strokeDasharray: `${fuse.toFixed(2)} ${(100 - fuse).toFixed(2)}`, strokeDashoffset: (100 - flame).toFixed(2),
            visibility: hidden, transition: "stroke-dasharray 1s linear, stroke-dashoffset 1s linear",
          }}
        />
        <path
          d={BORDER} fill="none" stroke="#FFE6A0" strokeWidth="5" strokeLinecap="round" pathLength={100}
          style={{
            strokeDasharray: "1.2 98.8", strokeDashoffset: (100 - flame).toFixed(2), visibility: hidden,
            transition: "stroke-dashoffset 1s linear", animation: "rvFlick .5s ease-in-out infinite",
          }}
        />
      </svg>
      <span aria-hidden="true" style={{ position: "absolute", inset: 0, borderRadius: 24, overflow: "hidden", pointerEvents: "none" }}>
        <span style={{ position: "absolute", right: -50, top: -50, width: 170, height: 170, borderRadius: "50%", border: "1px solid rgba(200,217,167,.22)" }} />
      </span>

      {/* the sparkler riding the burning end */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute", width: 0, height: 0, zIndex: 4, pointerEvents: "none",
          left: `${(tx / 3.5).toFixed(2)}%`, top: `${(ty / 2.1).toFixed(2)}%`, visibility: hidden,
          transition: "left 1s linear, top 1s linear", filter: "drop-shadow(0 0 2px rgba(255,196,80,.9))",
        }}
      >
        <span
          style={{
            position: "absolute", left: -30, top: -30, width: 60, height: 60, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,236,170,.85) 0%, rgba(255,190,80,.38) 30%, rgba(255,160,50,.12) 52%, rgba(255,160,50,0) 70%)",
            animation: "rvHalo .17s ease-in-out infinite alternate",
          }}
        />
        {EMBERS.map(([k, d, dl], i) => (
          <span
            key={`e${i}`}
            style={{
              position: "absolute", left: -1.25, top: -1.25, width: 2.5, height: 2.5, borderRadius: "50%", background: "#FFB347",
              boxShadow: "0 0 3px rgba(255,150,40,.9)", animation: `rvEmb${k} ${d}s ease-in ${dl}s infinite`,
            }}
          />
        ))}
        {SPARKS.map(([ang, k, d, dl, len], i) => (
          <span key={`s${i}`} style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${ang}deg)` }}>
            <span
              style={{
                position: "absolute", left: 0, top: -1, width: len, height: 2, borderRadius: 1, transformOrigin: "0 50%",
                background: "linear-gradient(90deg, rgba(255,251,232,0), #FFFBE8 35%, #FFD36B 70%, #FF9F2E)",
                animation: `rvSpk${k} ${d}s linear ${dl}s infinite`,
              }}
            />
          </span>
        ))}
        {POPS.map(([x, y, s, d, dl], i) => (
          <span
            key={`p${i}`}
            style={{
              position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: "#FFFBE8",
              boxShadow: "0 0 5px 2px rgba(255,190,70,.95)", animation: `rvPop2 ${d}s ease-out ${dl}s infinite`,
            }}
          />
        ))}
        <span
          style={{
            position: "absolute", left: -6, top: -6, width: 12, height: 12, borderRadius: "50%",
            background: "radial-gradient(circle, #FFFFFF 0%, #FFFFFF 25%, #FFF1B8 45%, rgba(255,200,90,0) 75%)",
            animation: "rvCore .09s steps(2) infinite",
          }}
        />
      </div>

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

/* ---------- journey map: a winding road with six stops ----------
   A heavy-set man walks from the start of the road, past "Eligibility check",
   and stops on "Health assessment"; the same man, slim, waits at the goal.
   The map is drawn at 350px wide and scaled to fit narrower phones. The walk
   itself (motion along the road, legs, arms, turn) is CSS in
   medical-assessment.css (.rv-walker, .rv-wk ...). */
const ROAD = "M 0 62 H 270 A 50 50 0 0 1 270 162 H 80 A 50 50 0 0 0 80 262 H 270 A 50 50 0 0 1 270 362 H 80 A 50 50 0 0 0 80 462 H 270 A 50 50 0 0 1 270 562 H 80 A 50 50 0 0 0 80 662 H 350";
const LINES = [62, 162, 262, 362, 462, 562, 662];
const MAP_H = 682;
const JR = 50;

type StopIcon = "check" | "plan" | "run" | "chat" | "flag";
const STOPS: { icon: StopIcon | "photo"; title: string; line: string; state: "done" | "now" | "next" | "goal" }[] = [
  { icon: "check", title: "Eligibility check", line: "Done", state: "done" },
  { icon: "photo", title: "Health assessment", line: "Blood test, doctor and dietitian consultation", state: "now" },
  { icon: "plan", title: "Personalised plan around your assessment", line: "Built by a doctor after assessing your health", state: "next" },
  { icon: "run", title: "Personalised programme", line: "Workouts, diet plans, education and more in one programme", state: "next" },
  { icon: "chat", title: "Regular follow-ups", line: "Daily follow-ups by health coaches", state: "next" },
  { icon: "flag", title: "Your lean goal", line: "", state: "goal" },
];

function JourneyMap() {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / 350));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrap} className="rv-map-wrap" style={{ height: MAP_H * scale }}>
      <div className="rv-map" style={{ height: MAP_H, transform: `scale(${scale})`, left: `calc(50% - ${175 * scale}px)` }}>
        <svg width="350" height={MAP_H} viewBox={`0 0 350 ${MAP_H}`} aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
          <path d={ROAD} fill="none" stroke="#193231" strokeWidth="24" strokeLinejoin="round" />
          <path className="rv-trail" d={ROAD} fill="none" stroke="#2D5A4E" strokeWidth="24" pathLength={100} strokeDasharray="100 100" strokeDashoffset="98.93" />
          <path d={ROAD} fill="none" stroke="#F9F7F2" strokeWidth="1.6" strokeDasharray="7 7" opacity=".85" />
        </svg>
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {STOPS.map((s, k) => <Stop key={s.title} k={k} {...s} />)}
        </ol>
        <div className="rv-walker">
          <svg className="rv-wk" width="36" height="60" viewBox="0 0 60 100" aria-hidden="true">
    <g className="bd">
    <g className="ju f"><rect x="25.6" y="34" width="6.8" height="13.5" rx="3.4" fill="#B27A56" />
    <path d="M24.2 30.5a4.8 4.8 0 0 1 9.6 0v8.5h-9.6z" fill="#A88A36" />
    <g className="jf f"><rect x="26" y="43.5" width="6" height="14" rx="3" fill="#B27A56" />
    <ellipse cx="29.4" cy="58.6" rx="3.4" ry="3.9" fill="#B27A56" />
    </g>
    </g>
    <g className="jt f"><rect x="21.5" y="57" width="11" height="26" rx="5.5" fill="#A8977A" />
    <g className="js f"><rect x="22.5" y="78" width="9" height="18" rx="4.5" fill="#A8977A" />
    <path d="M21.8 92.5h8.6c4.6 0 7.6 2 8.2 5.2v.8H21.8z" fill="#EEF0F2" />
    <path d="M21.8 97.4h16.8v1.3H21.8z" fill="#C9CDD1" />
    </g>
    </g>
    <path d="M19.5 55h19v6c0 4-3.6 7-9.5 7s-9.5-3-9.5-7z" fill="#C4B293" />
    <path d="M24 24c-4.6 3.4-6.6 10-6.4 18 .2 7 1 13 2.6 18.6l15.8 2.2c6.6-.6 11.6-4.8 12.2-12.4.6-7.4-2.4-14.4-7.2-19.6C37.8 25.6 33 23 28.6 22.6z" fill="#C9A84C" />
    <path d="M40.5 34c3.6 4 5.6 9 5.4 14.6-.2 5.2-2.6 9-6.6 11" stroke="#D9BD69" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".8" />
    <path d="M20.8 32c-1.6 5-1.8 12-.6 19.6" stroke="#A88A36" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".7" />
    <path d="M20.4 60.4l15.6 2.2" stroke="#A88A36" strokeWidth="1.2" opacity=".6" />
    <g className="jt n"><rect x="21.5" y="57" width="11" height="26" rx="5.5" fill="#C4B293" />
    <g className="js n"><rect x="22.5" y="78" width="9" height="18" rx="4.5" fill="#C4B293" />
    <path d="M21.8 92.5h8.6c4.6 0 7.6 2 8.2 5.2v.8H21.8z" fill="#FFFFFF" />
    <path d="M21.8 97.4h16.8v1.3H21.8z" fill="#C9CDD1" />
    </g>
    </g>
    <path d="M27.5 18.5h7.5v7.5c-2.4 1.4-5.2 1.4-7.5 0z" fill="#B27A56" />
    <ellipse cx="33.4" cy="13.6" rx="8.6" ry="9.4" fill="#C98E68" />
    <path d="M30 19.5c2 3.6 6.6 4.6 10 2.2 1.2-.9 1.8-2 1.8-3.2-3.2 1.2-7.6 1.6-11.8 1z" fill="#C98E68" />
    <ellipse cx="29.6" cy="14.6" rx="2" ry="2.7" fill="#B27A56" />
    <path d="M24.6 13.4C24 6.4 28.8 3.6 34 3.8c4.8.2 8.2 3 8.2 6.6-3.4-1.8-7.2-2-10.4-.8-2 .8-3.2 2.6-3.4 5.4l-1.6 1.8z" fill="#2A1E18" />
    <path d="M37 10.6l3.2-.4" stroke="#2A1E18" strokeWidth="1.1" strokeLinecap="round" />
    <circle cx="38.7" cy="12.9" r="1" fill="#1B1B1B" />
    <path d="M41.6 12.4c1.4 1.4 1.8 3 .6 4.2-.4.4-1 .5-1.6.4" fill="#C98E68" stroke="#B27A56" strokeWidth=".6" />
    <path d="M38.4 18.1c1.2.2 2.4.1 3.4-.4" stroke="#2A1E18" strokeWidth="1.3" strokeLinecap="round" />
    <g className="ju n"><rect x="25.6" y="34" width="6.8" height="13.5" rx="3.4" fill="#C98E68" />
    <path d="M24.2 30.5a4.8 4.8 0 0 1 9.6 0v8.5h-9.6z" fill="#C9A84C" />
    <g className="jf n"><rect x="26" y="43.5" width="6" height="14" rx="3" fill="#C98E68" />
    <ellipse cx="29.4" cy="58.6" rx="3.4" ry="3.9" fill="#C98E68" />
    </g>
    </g>
    </g>
    </svg>
        </div>
        <ConfettiBurst x={300} y={LINES[6] - 92} scale={0.9} />
        <ConfettiBurst x={262} y={LINES[6] - 70} scale={0.65} />
        <div className="rv-hop" style={{ position: "absolute", left: 286, top: LINES[6] - 61, zIndex: 2 }}>
          <svg width="27" height="62" viewBox="0 0 44 100" aria-hidden="true"><path d="M15.5 30L9.5 18M28.5 30l6-12" stroke="#C9A84C" strokeWidth="6.2" strokeLinecap="round" />
    <path d="M10.4 19.6L7.4 7.4M33.6 19.6l3-12.2" stroke="#C98E68" strokeWidth="4.4" strokeLinecap="round" />
    <circle cx="7" cy="5.6" r="2.8" fill="#C98E68" />
    <circle cx="37" cy="5.6" r="2.8" fill="#C98E68" />
    <rect x="15.4" y="56" width="6.4" height="37" rx="2.8" fill="#A8977A" />
    <rect x="22.2" y="56" width="6.4" height="37" rx="2.8" fill="#C4B293" />
    <path d="M13.4 92.4h7.8c.6 0 1 .5 1 1.1v2.7h-10.6c0-2 .8-3.8 1.8-3.8zM22 92.4h7.8c1 0 1.8 1.8 1.8 3.8H21v-2.7c0-.6.4-1.1 1-1.1z" fill="#FFFFFF" />
    <path d="M11.6 96.2h10.6v1.4H11.6zM21 96.2h10.6v1.4H21z" fill="#C9CDD1" />
    <path d="M15.2 54.5h13.6v5H15.2z" fill="#C4B293" />
    <path d="M14 28.5c2.4-2.2 13.6-2.2 16 0l-1 27c-4.6 1.2-9.4 1.2-14 0z" fill="#C9A84C" />
    <path d="M15 54.4c4.6 1 9.4 1 14 0" stroke="#A88A36" strokeWidth="1.2" />
    <path d="M19.4 26.6l2.6 4 2.6-4" stroke="#A88A36" strokeWidth="1.2" fill="none" />
    <rect x="19.6" y="19.5" width="4.8" height="8" rx="2" fill="#B27A56" />
    <ellipse cx="14.7" cy="13.8" rx="1.6" ry="2.3" fill="#B27A56" />
    <ellipse cx="29.3" cy="13.8" rx="1.6" ry="2.3" fill="#B27A56" />
    <ellipse cx="22" cy="13" rx="7.4" ry="8.6" fill="#C98E68" />
    <path d="M14.6 12.2c-.4-5.6 3-8.6 7.4-8.6s7.8 3 7.4 8.6c-1.4-2.6-3.8-3.8-7.4-3.8s-6 1.2-7.4 3.8z" fill="#2A1E18" />
    <path d="M17.6 10.4h2.8M23.6 10.4h2.8" stroke="#2A1E18" strokeWidth="1" strokeLinecap="round" />
    <circle cx="19" cy="12.6" r=".95" fill="#1B1B1B" />
    <circle cx="25" cy="12.6" r=".95" fill="#1B1B1B" />
    <path d="M22 13.4v2.6" stroke="#B27A56" strokeWidth=".9" strokeLinecap="round" />
    <path d="M19.8 16.5c1.4-.7 3-.7 4.4 0" stroke="#2A1E18" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    <path d="M19.2 18.2c1.7 1.4 3.9 1.4 5.6 0" stroke="#5A2E22" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
        </div>
      </div>
    </div>
  );
}

function Stop({ k, icon, title, line, state }: { k: number } & (typeof STOPS)[number]) {
  const right = k % 2 === 0;
  const x = right ? 320 : 30;
  const y = LINES[k] + JR;
  const d = state === "now" ? 56 : 42;
  const node =
    state === "now"
      ? { background: "#C9A84C", border: "3px solid #C9A84C", boxShadow: "0 0 0 3px #DEDACB", animation: "rvPulse 2s infinite" }
      : state === "done"
        ? { background: "#2D5A4E", color: "#C8D9A7", border: "3px solid #DEDACB" }
        : state === "goal"
          ? { background: "#193231", color: "#C9A84C", border: "3px solid #DEDACB" }
          : { background: "#fff", color: "rgba(25,50,49,.55)", border: "3px solid #DEDACB", boxShadow: "inset 0 0 0 2px rgba(25,50,49,.15)" };
  return (
    <li aria-current={state === "now" ? "step" : undefined}>
      <span
        style={{
          position: "absolute", left: x - Math.floor(d / 2), top: y - Math.floor(d / 2), width: d, height: d, borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2, ...node,
        }}
      >
        {icon === "photo" ? (
          <span role="img" aria-label="Home blood test" style={{ position: "relative", display: "block", width: 50, height: 50, borderRadius: "50%", overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/journey/journey1.webp" alt="" style={{ position: "absolute", left: -48, top: -34, width: 174, height: 95, maxWidth: "none" }} />
          </span>
        ) : (
          <Icon name={icon} size={18} sw={2} />
        )}
      </span>
      <div
        style={{
          position: "absolute", top: y - 38, width: 210, height: 76, display: "flex", flexDirection: "column", justifyContent: "center", zIndex: 2,
          ...(right ? { right: 66, textAlign: "right" as const } : { left: 66, textAlign: "left" as const }),
        }}
      >
        <div style={{ fontSize: 13, lineHeight: 1.22 }}>
          {state === "now" && (
            <>
              <span className="rv-chip" style={{ padding: "2px 8px", fontSize: 8.5, letterSpacing: ".1em", background: "#C9A84C", color: "#193231", marginBottom: 4 }}>YOU ARE HERE</span>
              <br />
            </>
          )}
          <b style={{ color: state === "next" ? "rgba(25,50,49,.6)" : "#193231" }}>{title}</b>
        </div>
        {line && (
          <span style={{ display: "block", marginTop: 2, fontSize: 10.5, lineHeight: 1.35, fontWeight: 600, color: "rgba(25,50,49,.55)" }}>{line}</span>
        )}
      </div>
    </li>
  );
}
