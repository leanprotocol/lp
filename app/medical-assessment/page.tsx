"use client";

/* Lean Protocol - /medical-assessment, the New Year 2027 funnel.
   Built from the "Revamp" design canvas. This page holds the questions, the
   loading screen, the projection, the BMI result and the sign-up form. After a
   successful sign-up it hands off, with a FULL page load, to
   /medical-assessment/thankyou (journey map -> New Year offer -> booked), for
   the same reason as /users2: a URL containing /thankyou is how Meta counts a
   completed enquiry (the Lead event is blocked for health advertisers).

   Step order:
     intro | target | height | weight | timing | loading | graph | bmi
     register (BMI 27+) or noteligible (BMI under 27)

   Pure ASCII: symbols are \u escapes (see ARCHITECTURE.md section 12). */

import { useEffect, useRef, useState } from "react";
import { GoButton, Header, Icon, LDQ, MINUS, NewYearLayer, OffButton, RDQ, Screen, TICK, trackView } from "./_ui";
import { LEAD_SOURCE } from "../../content/medical-assessment";

type Step = "intro" | "target" | "height" | "weight" | "timing" | "loading" | "graph" | "bmi" | "register" | "noteligible" | "sent";
type ChoiceKey = "target" | "timing";

const PRIME = "\u2032";
const DPRIME = "\u2033";
const APPROX = "\u2248";
const MID = "\u00B7";
const DASH = "\u2014";

const ORDER: Step[] = ["intro", "target", "height", "weight", "timing", "loading"];
const BACK: Partial<Record<Step, Step>> = {
  target: "intro", height: "target", weight: "height", timing: "weight",
  graph: "timing", bmi: "graph", register: "bmi", noteligible: "bmi",
};
const QN: Partial<Record<Step, number>> = { target: 1, height: 2, weight: 3, timing: 4 };
const HEAD: Partial<Record<Step, string>> = {
  loading: "ANALYSING", graph: "PROJECTION", bmi: "YOUR BMI", register: "LAST STEP", noteligible: "RESULT", sent: "ALL SET",
};
const TIME_LEFT: Partial<Record<Step, string>> = {
  target: `${APPROX} 90 sec left`, height: `${APPROX} 60 sec left`, weight: `${APPROX} 60 sec left`, timing: `${APPROX} 30 sec left`,
};

const QUESTIONS: Record<ChoiceKey, { title: string; options: string[]; img: string; caption: string; captionSize: number; next: Step }> = {
  target: {
    title: "How much are you planning to lose?",
    options: ["2-5 kg", "5-10 kg", "10 kg or more"],
    img: "/journey/journey5.webp", caption: "Real outcomes", captionSize: 28, next: "height",
  },
  timing: {
    title: "When would you like to begin?",
    options: ["As soon as possible", "Within one month", "Not sure yet"],
    img: "/journey/journey1.webp", caption: "Home visit", captionSize: 22, next: "loading",
  },
};

const STORIES = [
  { name: "Shantam, 29", result: "Lost 15.5 kg in 6 months*", img: "/testimonials/shantam.webp", quote: "" },
  { name: "Atreyee, 28", result: "Lost 6 kg*", img: "/before-after/atreyee-before-after.jpeg", quote: "My wedding approached and I lost more than I thought I would." },
  { name: "Rohit, 39", result: "Lost 9.1 kg in 15 weeks*", img: "/testimonials/rohit.webp", quote: "They fixed my protein before they touched anything else." },
  { name: "Neema, 46", result: "Lost 10.8 kg in 4 months*", img: "/testimonials/neema.webp", quote: "At 46 I thought it was too late. The plan proved me wrong." },
];

const LOAD_MSGS = ["Reading your inputs", "Modelling your metabolism", "Comparing to member outcomes", "Building your projection"];

const BANDS: [string, string][] = [
  ["Underweight", "#8FB8D9"], ["Normal", "#9CBF6B"], ["Overweight", "#E3C04A"], ["Obesity", "#DE9A4E"], ["Extreme", "#C85A42"],
];

/* Written per band: the headline, the explanation and the bullets all change
   with the result. Kept short - this sits at the end of the questions. */
const BAND_CONTENT: [string, string, string[]][] = [
  ["A low BMI needs a health expert to look at why first.", "Weight loss is not the goal here. Thyroid, absorption and nutrition come first.",
    ["A GLP-1 protocol would not be appropriate.", "The panel still checks thyroid, iron and hormones."]],
  ["You are in the normal range, but where fat sits matters more than the number.", "A normal BMI can still hide visceral fat, which is what drives insulin resistance.",
    ["Waist size tells a health expert more than BMI here.", "The panel reads insulin, HbA1c and lipids directly."]],
  ["This range is linked to early insulin resistance and a slowing metabolism.", "It is also the window where intervention works best, while the changes are still reversible.",
    ["Eligibility usually needs BMI 27+ with a related condition.", "Your health expert decides that from the panel, not from BMI."]],
  ["At this range weight is likely affecting other systems already.", "Blood pressure, liver markers and glucose are often affected before symptoms show.",
    ["BMI 30+ is the usual threshold a health expert considers.", "Any prescription still depends on your panel and history."]],
  ["This range carries significant metabolic risk.", "Weight at this level rarely acts alone. Supervised care with regular review is essential.",
    ["An endocrinologist reviews your case first.", "Existing medication is accounted for before anything starts."]],
];

/* The programme is for BMI 27 and above. */
const MIN_BMI = 27;

/* BMI gauge: five arc segments over the top half of a circle. */
function gpt(deg: number, r = 120, cx = 150, cy = 150) {
  const a = (deg * Math.PI) / 180;
  return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
}
const GAUGE = Array.from({ length: 5 }, (_, i) => `M ${gpt(180 + 36 * i + 1.5)} A 120 120 0 0 1 ${gpt(180 + 36 * (i + 1) - 1.5)}`);

const RING_R = 40;
const RING_C = 2 * Math.PI * RING_R;

const TILES: { icon: "steth" | "drop" | "bowl"; label: string }[] = [
  { icon: "drop", label: "At-home blood test" },
  { icon: "steth", label: "Certified doctor-led care" },
  { icon: "bowl", label: "Scientific diet plans" },
];

const PANEL = ["/lp-assets/experts/alka.jpeg", "/lp-assets/experts/nishant.jpeg", "/lp-assets/experts/aparna.jpeg"];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];

function bandOf(bmi: number) {
  return bmi < 18.5 ? 0 : bmi < 25 ? 1 : bmi < 30 ? 2 : bmi < 40 ? 3 : 4;
}

/* Where the needle points, 0-100 across the five equal segments. */
function gaugePos(bmi: number) {
  if (bmi < 18.5) return (bmi / 18.5) * 20;
  if (bmi < 25) return 20 + ((bmi - 18.5) / 6.5) * 20;
  if (bmi < 30) return 40 + ((bmi - 25) / 5) * 20;
  if (bmi < 40) return 60 + ((bmi - 30) / 10) * 20;
  return 80 + Math.min(1, (bmi - 40) / 10) * 20;
}

/* The projection: same model as /users2. */
function project(w: number, goal: number | undefined) {
  const months = goal === 0 || goal === 1 ? 3 : 6;
  const goalKg = goal === 0 ? 5 : goal === 1 ? 10 : Math.ceil(w * 0.22);
  const loss = Math.min(goalKg, Math.ceil(w * 0.22));
  const target = Math.max(45, w - loss);
  const lossKg = w - target;
  const lossPct = months === 6 && target > 45 ? 22 : Math.round((lossKg / w) * 100);
  const now = new Date();
  const mp = Array.from({ length: months + 1 }, (_, k) => {
    const d = new Date(now.getFullYear(), now.getMonth() + k, 1);
    return { label: MONTHS[d.getMonth()], year: d.getFullYear() };
  });
  const yTop = 12, yBot = 140, xL = 6, xR = 314, hiV = w + 2, loV = target - 4;
  const yFor = (v: number) => yTop + ((hiV - v) / (hiV - loV)) * (yBot - yTop);
  const pts = mp.map((m, i) => {
    const t = i / months;
    const v = w - (w - target) * (1 - Math.pow(1 - t, 1.9));
    return { x: Math.round(xL + t * (xR - xL)), y: Math.round(yFor(v) * 10) / 10, label: m.label, last: i === months };
  });
  let line = `M ${pts[0].x} ${pts[0].y}`;
  for (let j = 1; j < pts.length; j++) {
    const p0 = pts[j - 1], p1 = pts[j], cx = (p0.x + p1.x) / 2;
    line += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  const area = `${line} L ${pts[months].x} ${yBot} L ${pts[0].x} ${yBot} Z`;
  const grid = [Math.round(hiV), Math.round((hiV + loV) / 2), Math.round(loV)].map((v) => ({ v, y: Math.round(yFor(v)) }));
  return {
    months, target, lossKg, lossPct, pts, line, area, grid,
    goalLead: months === 3 ? "Your goal" : "We can help you reach",
    targetDate: `${mp[months].label} ${mp[months].year}`,
  };
}

export default function MedicalAssessmentPage() {
  const [step, setStep] = useState<Step>("intro");
  const [ans, setAns] = useState<Partial<Record<ChoiceKey, number>>>({});
  const [ft, setFt] = useState(5);
  const [inch, setInch] = useState(7);
  const [w, setW] = useState(80);
  const [load, setLoad] = useState(0);
  const [story, setStory] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [mkt, setMkt] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const advance = useRef<ReturnType<typeof setTimeout> | null>(null);
  const campaign = useRef<Record<string, string>>({});
  const landingUrl = useRef("");
  const firstView = useRef(true);

  /* Campaign attribution, read once from the landing URL. */
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      CAMPAIGN_KEYS.forEach((k) => {
        const v = q.get(k);
        if (v) campaign.current[k] = v.slice(0, 200);
      });
      landingUrl.current = window.location.href;
    } catch {
      /* attribution is best-effort */
    }
    return () => {
      if (advance.current) clearTimeout(advance.current);
    };
  }, []);

  /* Drop-off by screen, as virtual pageviews. The first screen is the real
     page load, already counted by the tags. */
  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    trackView(step, `Medical assessment - ${step}`);
  }, [step]);

  /* Loading: about 4 seconds, with a member story every 1.5 seconds. */
  useEffect(() => {
    if (step !== "loading") return;
    const loadT = setInterval(() => setLoad((n) => Math.min(100, n + 4)), 160);
    const storyT = setInterval(() => setStory((s) => (s + 1) % STORIES.length), 1500);
    return () => {
      clearInterval(loadT);
      clearInterval(storyT);
    };
  }, [step]);

  /* The loading screen moves on by itself once the ring is full. */
  useEffect(() => {
    if (step === "loading" && load >= 100) setStep("graph");
  }, [step, load]);

  const go = (s: Step) => {
    if (advance.current) clearTimeout(advance.current);
    setSendError(null);
    if (s === "loading") {
      setLoad(0); // reset in the same render, so a full ring from an earlier visit cannot skip the screen
      setStory(0);
    }
    setStep(s);
  };
  const next = () => {
    if (step === "graph") return go("bmi");
    const i = ORDER.indexOf(step);
    if (i > -1 && i < ORDER.length - 1) go(ORDER[i + 1]);
  };
  const pick = (key: ChoiceKey, i: number) => {
    setAns((a) => ({ ...a, [key]: i }));
    if (advance.current) clearTimeout(advance.current);
    advance.current = setTimeout(() => go(QUESTIONS[key].next), 320);
  };

  const inches = ft * 12 + inch;
  const cm = Math.round(inches * 2.54);
  const rulerPct = Math.max(0, Math.min(100, 100 - ((inches - 48) / (84 - 48)) * 100));
  const bmiNum = w / Math.pow(cm / 100, 2);
  const bandIdx = bandOf(bmiNum);
  const proj = project(w, ans.target);
  const mi = Math.min(3, Math.floor(load / 26));
  const phoneDigits = phone.replace(/\D/g, "");
  const canSubmit = name.trim().length > 0 && /^[6-9]\d{9}$/.test(phoneDigits) && consent;
  const firstName = name.trim().split(" ")[0] || "friend";

  async function submit() {
    if (!canSubmit || sending) return;
    setSending(true);
    setSendError(null);
    try {
      const res = await fetch("/api/users/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: `+91${phoneDigits}`,
          weight: String(w),
          height_cm: String(cm),
          bmi: bmiNum.toFixed(1),
          bmi_band: BANDS[bandIdx][0],
          goal: "",
          target_loss: ans.target !== undefined ? QUESTIONS.target.options[ans.target] : "",
          conditions: "",
          conditions_other: "",
          timeline: ans.timing !== undefined ? QUESTIONS.timing.options[ans.timing] : "",
          projected_target_kg: String(proj.target),
          source: LEAD_SOURCE,
          consent_contact: "Yes",
          consent_age_18_plus: "Yes",
          consent_marketing: mkt ? "Yes" : "No",
          consent_recorded_at: new Date().toISOString(),
          ...campaign.current,
          page_url: landingUrl.current || window.location.href,
          referrer: document.referrer,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) throw new Error(data?.error || "Could not submit. Please try again.");

      /* A FULL navigation, not router.push: the pixels record PageView when the
         layout loads, so a client-side route change would never register a
         view on /thankyou. Name and phone go through session storage, never the
         URL - every pixel on the next page records the URL. */
      try {
        sessionStorage.setItem(
          "lp_ma",
          JSON.stringify({ name: firstName, fullName: name.trim(), phone: phoneDigits, fired: false }),
        );
        window.location.assign("/medical-assessment/thankyou");
        return;
      } catch {
        /* storage locked: confirm in place instead */
      }
      setStep("sent");
    } catch (err) {
      setSendError(err instanceof Error ? err.message : "Could not submit. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function restart() {
    setAns({});
    setName("");
    setPhone("");
    setConsent(false);
    setMkt(false);
    go("intro");
  }

  const qNum = QN[step];

  return (
    <div className="rv">
      <div className="rv-bg" aria-hidden="true" />
      <NewYearLayer year={step === "intro" || !!qNum} />
      <Header
        onBack={BACK[step] ? () => go(BACK[step] as Step) : undefined}
        newYear={step === "intro"}
        chip={qNum ? `QUESTION ${qNum} / 4` : HEAD[step]}
        bars={qNum ? { total: 4, current: qNum } : undefined}
      />

      {step === "intro" && (
        <Screen key="intro" foot={<GoButton onClick={next}>Check your eligibility</GoButton>}>
          <div className="rv-step">
            <h1 className="rv-h" style={{ marginTop: 4, fontSize: 34, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-.035em" }}>
              Let{"\u2019"}s begin <span style={{ color: "#2D5A4E" }}>2027</span>
              <br />
              <span className="rv-serif" style={{ color: "#2D5A4E", fontSize: "1.1em", lineHeight: 1.05 }}>
                with a healthier
                <br />
                commitment.
              </span>
            </h1>
            <div
              style={{
                position: "relative", height: 290, marginTop: 16, borderRadius: 30, overflow: "hidden",
                background: "radial-gradient(120% 95% at 50% 20%, #4A806C 0%, #2D5A4E 45%, #193231 100%)",
                boxShadow: "0 24px 50px rgba(25,50,49,.25)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/journey/entry-doctors.webp"
                alt="Dr. Archana Gupta and Dr. Siddharth Garg"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(25,50,49,0) 55%, rgba(14,28,26,.75))" }} />
              <div style={{ position: "absolute", left: 14, right: 14, bottom: 14, display: "flex", justifyContent: "space-between", gap: 8 }}>
                <NameTag name="Dr. Archana Gupta" role="Senior Dietitian" />
                <NameTag name="Dr. Siddharth Garg" role="MD, Internal Medicine" right />
              </div>
            </div>
            <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
              {TILES.map((t) => (
                <div
                  key={t.label}
                  style={{
                    borderRadius: 16, background: "#fff", border: "1px solid rgba(25,50,49,.08)", padding: "12px 10px",
                    display: "grid", gap: 6, justifyItems: "start",
                  }}
                >
                  <span style={{ width: 30, height: 30, borderRadius: 10, background: "#EEF2E4", color: "#2D5A4E", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name={t.icon} size={17} />
                  </span>
                  <span style={{ fontSize: 12.5, fontWeight: 800, lineHeight: 1.25 }}>{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Screen>
      )}

      {(step === "target" || step === "timing") && (
        <Screen
          key={step}
          foot={ans[step] !== undefined ? <GoButton onClick={() => go(QUESTIONS[step].next)}>Continue</GoButton> : <OffButton>Pick one to continue</OffButton>}
        >
          <div className="rv-step">
            <Banner img={QUESTIONS[step].img} caption={QUESTIONS[step].caption} size={QUESTIONS[step].captionSize} />
            <QHead n={qNum || 1} left={TIME_LEFT[step] || ""} title={QUESTIONS[step].title} />
            <div style={{ marginTop: 18, display: "grid", gap: 10 }} role="radiogroup" aria-label={QUESTIONS[step].title}>
              {QUESTIONS[step].options.map((label, i) => {
                const on = ans[step] === i;
                return (
                  <button
                    key={label}
                    type="button"
                    className="rv-opt"
                    role="radio"
                    aria-checked={on}
                    onClick={() => pick(step, i)}
                    style={on ? { background: "#193231", borderColor: "#193231", color: "#F9F7F2", boxShadow: "0 14px 30px rgba(25,50,49,.25)" } : undefined}
                  >
                    <span className="rv-key" style={on ? { background: "#C9A84C", color: "#193231" } : undefined}>{"ABC".charAt(i)}</span>
                    <span style={{ flex: 1, fontWeight: 700, fontSize: 16, lineHeight: 1.3 }}>{label}</span>
                    <span className="rv-radio" style={on ? { background: "#C8D9A7", borderColor: "#C8D9A7", color: "#193231" } : undefined}>{on ? TICK : ""}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Screen>
      )}

      {step === "height" && (
        <Screen key="height" foot={<GoButton onClick={next}>Continue</GoButton>}>
          <div className="rv-step">
            <QHead n={2} left={TIME_LEFT.height || ""} title="How tall are you?" />
            <div className="rv-card" style={{ marginTop: 18, padding: "20px 18px", display: "flex", gap: 18 }}>
              <div
                aria-hidden="true"
                style={{
                  position: "relative", flex: "none", width: 46, height: 250, borderRadius: 14,
                  background:
                    "repeating-linear-gradient(180deg, rgba(25,50,49,.25) 0 2px, transparent 2px 12px) left/14px 100% no-repeat, repeating-linear-gradient(180deg, rgba(25,50,49,.5) 0 2px, transparent 2px 48px) left/26px 100% no-repeat, #DEDACB",
                }}
              >
                <div
                  style={{
                    position: "absolute", left: 0, right: -6, height: 4, marginTop: -2, borderRadius: 2, background: "#C9A84C",
                    boxShadow: "0 0 0 5px rgba(201,168,76,.2)", transition: "top .3s cubic-bezier(.2,.7,.2,1)", top: `${rulerPct.toFixed(1)}%`,
                  }}
                />
              </div>
              <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 800, fontSize: 56, letterSpacing: "-.04em", lineHeight: 1 }} aria-live="polite">
                    {ft}{PRIME} {inch}{DPRIME}
                  </div>
                  <span className="rv-chip" style={{ marginTop: 10, background: "#EEF2E4", color: "#2D5A4E" }}>{cm} cm</span>
                </div>
                <Stepper label="FEET" onDown={() => setFt((v) => Math.max(4, v - 1))} onUp={() => setFt((v) => Math.min(7, v + 1))} what="feet" />
                <Stepper label="INCHES" onDown={() => setInch((v) => Math.max(0, v - 1))} onUp={() => setInch((v) => Math.min(11, v + 1))} what="inches" />
              </div>
            </div>
          </div>
        </Screen>
      )}

      {step === "weight" && (
        <Screen key="weight" foot={<GoButton onClick={next}>Continue</GoButton>}>
          <div className="rv-step">
            <QHead n={3} left={TIME_LEFT.weight || ""} title="And what do you weigh today?" hint="Roughly is fine." />
            <div className="rv-card" style={{ marginTop: 18, padding: "26px 18px 18px", textAlign: "center" }}>
              <div aria-live="polite">
                <span style={{ fontWeight: 800, fontSize: 76, letterSpacing: "-.05em", lineHeight: 1 }}>{w}</span>
                <span style={{ fontSize: 22, fontWeight: 800, color: "rgba(25,50,49,.45)", marginLeft: 6 }}>kg</span>
              </div>
              <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 10 }}>
                <button type="button" className="rv-nub" onClick={() => setW((v) => Math.max(40, v - 1))} aria-label="Decrease weight">{MINUS}</button>
                <input
                  type="range" className="rv-ruler" min={40} max={180} value={w}
                  onChange={(e) => setW(Number(e.target.value))} aria-label="Weight in kilograms"
                />
                <button type="button" className="rv-nub" onClick={() => setW((v) => Math.min(180, v + 1))} aria-label="Increase weight">+</button>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", margin: "8px 58px 0", fontSize: 11, fontWeight: 800, color: "rgba(25,50,49,.4)" }}>
                <span>40</span><span>110</span><span>180</span>
              </div>
            </div>
          </div>
        </Screen>
      )}

      {step === "loading" && (
        <Screen key="loading">
          <div className="rv-step">
            <div style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ position: "relative", flex: "none", width: 80, height: 80 }}>
                <svg width="80" height="80" viewBox="0 0 96 96" aria-hidden="true">
                  <defs>
                    <linearGradient id="rvRing" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#2D5A4E" />
                      <stop offset="100%" stopColor="#C9A84C" />
                    </linearGradient>
                  </defs>
                  <circle cx="48" cy="48" r={RING_R} fill="none" stroke="rgba(25,50,49,.08)" strokeWidth="9" />
                  <circle
                    cx="48" cy="48" r={RING_R} fill="none" stroke="url(#rvRing)" strokeWidth="9" strokeLinecap="round"
                    strokeDasharray={RING_C.toFixed(1)} strokeDashoffset={(RING_C * (1 - load / 100)).toFixed(1)}
                    transform="rotate(-90 48 48)" style={{ transition: "stroke-dashoffset .12s linear" }}
                  />
                </svg>
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 21, letterSpacing: "-.03em" }}>
                  {load}<span style={{ fontSize: 12 }}>%</span>
                </div>
              </div>
              <div style={{ minWidth: 0 }} aria-live="polite">
                <div className="rv-eye">Analysing</div>
                <div style={{ marginTop: 4, fontWeight: 800, fontSize: 17, lineHeight: 1.25 }}>{LOAD_MSGS[mi]}</div>
                <div style={{ marginTop: 4, fontSize: 12.5, fontWeight: 700, color: "rgba(25,50,49,.5)" }}>Step {mi + 1} of 4</div>
              </div>
            </div>
            <div style={{ position: "relative", height: 330, marginTop: 14 }}>
              {STORIES.map((st, i) => {
                const on = i === story;
                return (
                  <div
                    key={st.name}
                    className="rv-dark"
                    aria-hidden={!on}
                    style={{
                      position: "absolute", inset: 0, display: "flex", flexDirection: "column", overflow: "hidden",
                      boxShadow: "0 24px 50px rgba(25,50,49,.28)", transition: "opacity .5s ease, transform .5s cubic-bezier(.2,.7,.2,1)",
                      opacity: on ? 1 : 0, transform: on ? "none" : "translateY(12px)", pointerEvents: on ? "auto" : "none",
                    }}
                  >
                    <div style={{ position: "relative", flex: 1, minHeight: 0 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={st.img} alt={st.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 22%" }} />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(14,20,17,0) 45%, rgba(14,20,17,.9))" }} />
                      <div style={{ position: "absolute", left: 18, right: 18, bottom: 16 }}>
                        <span className="rv-chip" style={{ padding: "5px 12px", fontSize: 11, background: "rgba(200,217,167,.2)", border: "1px solid rgba(200,217,167,.5)", color: "#C8D9A7" }}>{st.result}</span>
                        <b style={{ display: "block", marginTop: 8, fontSize: 21, letterSpacing: "-.02em" }}>{st.name}</b>
                      </div>
                    </div>
                    {st.quote && (
                      <div className="rv-serif" style={{ padding: "12px 18px 14px", fontSize: 18, lineHeight: 1.3, color: "#F9F7F2" }}>
                        {LDQ}{st.quote}{RDQ}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 10 }} aria-hidden="true">
              {STORIES.map((st, i) => (
                <span key={st.name} style={{ height: 6, borderRadius: 3, transition: "all .3s", width: i === story ? 22 : 6, background: i === story ? "#2D5A4E" : "rgba(25,50,49,.18)" }} />
              ))}
            </div>
            <div className="rv-card" style={{ marginTop: 10, padding: "0 16px" }}>
              {LOAD_MSGS.map((t, i) => {
                const done = i < mi || load >= 98;
                const cur = i === mi && !done;
                return (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, padding: "7px 0", borderTop: i ? "1px solid rgba(25,50,49,.07)" : undefined }}>
                    <span
                      style={{
                        flex: "none", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 10, fontWeight: 800,
                        ...(done
                          ? { background: "#C9A84C", color: "#193231" }
                          : cur
                            ? { border: "2px solid #C8D9A7", borderTopColor: "#2D5A4E", animation: "rvSpin .9s linear infinite" }
                            : { border: "2px solid rgba(25,50,49,.15)" }),
                      }}
                    >
                      {done ? TICK : ""}
                    </span>
                    <span style={{ fontSize: 13.5, fontWeight: 700, color: done || cur ? "#193231" : "rgba(25,50,49,.4)" }}>{t}</span>
                  </div>
                );
              })}
            </div>
            <p className="rv-fine" style={{ margin: "8px 0 14px" }}>*Individual results vary. Names and results shown with member consent.</p>
          </div>
        </Screen>
      )}

      {step === "graph" && (
        <Screen key="graph" foot={<GoButton onClick={next}>Get my insights</GoButton>}>
          <div className="rv-step">
            <div style={{ textAlign: "center" }}>
              <div className="rv-eye" style={{ marginTop: 6 }}>{proj.goalLead}</div>
              <div style={{ marginTop: 6, fontWeight: 800, fontSize: 88, letterSpacing: "-.05em", lineHeight: 0.95, animation: "rvPop .6s both" }}>
                {proj.target}
                <span style={{ fontSize: 32, letterSpacing: "-.02em" }}> kg*</span>
              </div>
              <div style={{ marginTop: 12 }}>
                <span className="rv-chip" style={{ background: "#193231", color: "#C8D9A7", fontSize: 16, padding: "9px 18px" }}>by {proj.targetDate}</span>
              </div>
            </div>
            <div className="rv-dark rv-snowy" style={{ marginTop: 18, padding: "18px 16px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: "#C8D9A7" }}>Your projected weight</span>
                <span style={{ fontSize: 11.5, color: "rgba(249,247,242,.55)" }}>Modelled from your numbers</span>
              </div>
              <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "4px 0 22px", flex: "none" }}>
                  {proj.grid.map((g) => (
                    <div key={g.v} style={{ fontSize: 11, fontWeight: 700, color: "rgba(249,247,242,.5)", textAlign: "right", lineHeight: 1 }}>{g.v}</div>
                  ))}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <svg viewBox="0 0 320 160" preserveAspectRatio="none" role="img" aria-label="Projected weight over the coming months" style={{ width: "100%", height: 150, display: "block" }}>
                    <defs>
                      <linearGradient id="rvFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C8D9A7" stopOpacity=".35" />
                        <stop offset="100%" stopColor="#C8D9A7" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {proj.grid.map((g) => (
                      <line key={g.v} x1="0" y1={g.y} x2="320" y2={g.y} stroke="rgba(249,247,242,.12)" strokeWidth="1" strokeDasharray="3 5" />
                    ))}
                    <path d={proj.area} fill="url(#rvFill)" />
                    <path
                      d={proj.line} fill="none" stroke="#C8D9A7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                      strokeDasharray="1000" vectorEffect="non-scaling-stroke" style={{ animation: "rvDraw 1.4s cubic-bezier(.2,.7,.2,1) both" }}
                    />
                    {proj.pts.map((p) => (
                      <circle key={p.x} cx={p.x} cy={p.y} r={p.last ? 6 : 4} fill={p.last ? "#C9A84C" : "#C8D9A7"} stroke="#193231" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    ))}
                  </svg>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                    {proj.pts.map((p) => (
                      <div key={p.x} style={{ fontSize: 11, fontWeight: 800, lineHeight: 1, color: p.last ? "#C9A84C" : "rgba(249,247,242,.5)" }}>{p.label}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, marginTop: 12 }}>
              <div className="rv-card" style={{ padding: 16 }}>
                <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: "-.03em" }}>{MINUS}{proj.lossKg} kg</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: "rgba(25,50,49,.55)", marginTop: 2 }}>Projected loss*</div>
              </div>
              <div className="rv-card" style={{ padding: 16 }}>
                <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: "-.03em", color: "#A88A2E" }}>{proj.lossPct}%</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: "rgba(25,50,49,.55)", marginTop: 2 }}>Of body weight*</div>
              </div>
            </div>
            <p className="rv-fine">*Individual results vary. Not a prediction or a guarantee of outcomes.</p>
          </div>
        </Screen>
      )}

      {step === "bmi" && (
        <Screen key="bmi" foot={<GoButton onClick={() => go(bmiNum < MIN_BMI ? "noteligible" : "register")}>Unlock my plan</GoButton>}>
          <div className="rv-step">
            <div className="rv-eye" style={{ marginTop: 6, textAlign: "center" }}>Your BMI</div>
            <div style={{ position: "relative", width: 300, height: 178, margin: "4px auto 0" }}>
              <svg width="300" height="178" viewBox="0 0 300 178" role="img" aria-label={`BMI gauge: ${bmiNum.toFixed(1)}, ${BANDS[bandIdx][0]}`}>
                {GAUGE.map((d, i) => (
                  <path key={d} d={d} fill="none" stroke={BANDS[i][1]} strokeWidth="20" strokeLinecap="round" style={{ opacity: i === bandIdx ? 1 : 0.28 }} />
                ))}
                <g style={{ transformOrigin: "150px 150px", transition: "transform .9s cubic-bezier(.2,.7,.2,1)", transform: `rotate(${(gaugePos(bmiNum) * 1.8).toFixed(1)}deg)` }}>
                  <line x1="150" y1="150" x2="58" y2="150" stroke="#193231" strokeWidth="5" strokeLinecap="round" />
                </g>
                <circle cx="150" cy="150" r="11" fill="#193231" />
                <circle cx="150" cy="150" r="4" fill="#C9A84C" />
              </svg>
            </div>
            <div style={{ textAlign: "center", marginTop: -4 }}>
              <div style={{ fontWeight: 800, fontSize: 58, letterSpacing: "-.05em", lineHeight: 1, animation: "rvPop .6s both" }}>{bmiNum.toFixed(1)}</div>
              <span className="rv-chip" style={{ marginTop: 10, background: BANDS[bandIdx][1], color: "#193231" }}>{BANDS[bandIdx][0]} range</span>
            </div>
            <div className="rv-dark rv-snowy" style={{ marginTop: 18, padding: 18 }}>
              <div className="rv-eye" style={{ color: "#C8D9A7" }}>What this means for you</div>
              <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.5, fontWeight: 700 }}>{BAND_CONTENT[bandIdx][0]}</p>
              <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.55, color: "#A8BEB7" }}>{BAND_CONTENT[bandIdx][1]}</p>
              <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
                {BAND_CONTENT[bandIdx][2].map((t) => (
                  <div key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 12.5, lineHeight: 1.45, color: "#C8D9A7" }}>
                    <span style={{ flex: "none", width: 18, height: 18, borderRadius: "50%", background: "rgba(201,168,76,.22)", color: "#C9A84C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800 }}>{TICK}</span>
                    {t}
                  </div>
                ))}
              </div>
            </div>
            <p className="rv-fine" style={{ textAlign: "left" }}>
              Asian-Indian cut-offs are lower than the scale shown {DASH} overweight starts at 23. Screening signal only, not a diagnosis.
            </p>
          </div>
        </Screen>
      )}

      {step === "register" && (
        <Screen
          key="register"
          foot={
            <>
              {canSubmit ? (
                <GoButton onClick={submit} busy={sending}>{sending ? "Sending..." : "Unlock my plan"}</GoButton>
              ) : (
                <OffButton>Unlock my plan</OffButton>
              )}
              {sendError && <p className="rv-err" role="alert">{sendError}</p>}
            </>
          }
        >
          <div className="rv-step">
            <div className="rv-eye" style={{ marginTop: 6 }}>Last step</div>
            <h2 className="rv-h" style={{ marginTop: 6, fontSize: 34, lineHeight: 1.06, letterSpacing: "-.035em" }}>
              Unlock your <span className="rv-serif" style={{ color: "#2D5A4E" }}>weight-management assessment.</span>
            </h2>
            <div style={{ marginTop: 18, display: "grid", gap: 12 }}>
              <label style={{ display: "grid", gap: 6 }}>
                <span className="rv-label">Your name</span>
                <input type="text" className="rv-field" value={name} onChange={(e) => setName(e.target.value.slice(0, 80))} placeholder="Enter your name" autoComplete="name" />
              </label>
              <label style={{ display: "grid", gap: 6 }}>
                <span className="rv-label">WhatsApp number</span>
                <span className="rv-field" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <b style={{ fontSize: 16, color: "#193231" }}>+91</b>
                  <span aria-hidden="true" style={{ width: 1, height: 24, background: "rgba(25,50,49,.15)" }} />
                  <input
                    type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="10-digit number" inputMode="numeric" autoComplete="tel-national" maxLength={10}
                    style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", font: "inherit", fontSize: 16, color: "#193231", padding: "16px 0" }}
                  />
                </span>
              </label>
            </div>
            <p style={{ fontSize: 12, lineHeight: 1.5, color: "rgba(25,50,49,.6)", margin: "10px 0 12px" }}>
              We use your details and answers only so our expert can call you. We never sell your data.
            </p>
            <div style={{ display: "grid", gap: 10 }}>
              <label className="rv-check">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>
                  I{"\u2019"}m 18+, agree to be contacted and accept the{" "}
                  <a href="/medical-assessment/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and Terms.
                </span>
              </label>
              <label className="rv-check">
                <input type="checkbox" checked={mkt} onChange={(e) => setMkt(e.target.checked)} />
                <span>Send me health tips and offers on WhatsApp <span style={{ opacity: 0.65 }}>(optional)</span>.</span>
              </label>
            </div>
            <div className="rv-card" style={{ marginTop: 16, padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", flex: "none" }}>
                {PANEL.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src} src={src} alt=""
                    style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", objectPosition: "center 15%", border: "3px solid #fff", marginLeft: i ? -14 : 0 }}
                  />
                ))}
              </div>
              <div style={{ minWidth: 0 }}>
                <b style={{ display: "block", fontSize: 14, lineHeight: 1.3 }}>Doctors and dietitians on our panel</b>
                <span style={{ display: "block", fontSize: 12, color: "rgba(25,50,49,.6)", marginTop: 2 }}>look at every plan before it starts.</span>
              </div>
            </div>
            <div style={{ marginTop: 16, textAlign: "center" }}>
              <div className="rv-eye" style={{ color: "rgba(25,50,49,.45)", fontSize: 10.5 }}>Partnered with renowned companies</div>
              <div style={{ marginTop: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, flexWrap: "wrap" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/lp-assets/logo-redcliffe.png" alt="Redcliffe Labs" style={{ height: 32, width: "auto", objectFit: "contain" }} />
                <span role="img" aria-label="MrMed" style={{ fontWeight: 800, fontSize: 24, lineHeight: 1, letterSpacing: "-.02em", whiteSpace: "nowrap" }}>
                  <span style={{ color: "#16B5C4" }}>mr</span>
                  <span style={{ color: "#2E6FB0" }}>med</span>
                  <span style={{ color: "#16B5C4" }}>.in</span>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/lp-assets/logo-cult.png" alt="Cult.fit" style={{ height: 32, width: "auto", objectFit: "contain" }} />
              </div>
            </div>
          </div>
        </Screen>
      )}

      {step === "noteligible" && (
        <Screen key="noteligible" foot={<GoButton onClick={restart}>Refill the form</GoButton>}>
          <div className="rv-step" style={{ textAlign: "center", paddingTop: 40 }}>
            <div
              aria-hidden="true"
              style={{
                width: 96, height: 96, borderRadius: "50%", margin: "0 auto", background: "#fff", border: "1px solid rgba(25,50,49,.1)",
                boxShadow: "0 14px 34px rgba(25,50,49,.08)", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 42, fontWeight: 800, color: "#A88A2E",
              }}
            >
              !
            </div>
            <h2 className="rv-h" style={{ marginTop: 24 }}>You are not eligible for this programme</h2>
            <p className="rv-p" style={{ fontSize: 16 }}>Our programme is for people with a BMI of {MIN_BMI} or above. Your BMI is {bmiNum.toFixed(1)}.</p>
            <p className="rv-p">If you filled in your height or weight wrongly, please refill the form.</p>
          </div>
        </Screen>
      )}

      {step === "sent" && (
        <Screen key="sent">
          <div className="rv-step" style={{ textAlign: "center", paddingTop: 14 }}>
            <h1 className="rv-h" style={{ marginTop: 28, fontSize: 32, lineHeight: 1.08 }}>
              You are in, <span className="rv-serif" style={{ color: "#2D5A4E" }}>{firstName}.</span>
            </h1>
            <p className="rv-p" style={{ fontSize: 16 }}>We will message you on WhatsApp within 24 hours.</p>
          </div>
        </Screen>
      )}
    </div>
  );
}

/* ---------- small pieces ---------- */

function NameTag({ name, role, right = false }: { name: string; role: string; right?: boolean }) {
  return (
    <div
      style={{
        padding: "7px 11px", borderRadius: 14, background: "rgba(14,28,26,.6)", border: "1px solid rgba(200,217,167,.35)",
        backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", textAlign: right ? "right" : "left",
      }}
    >
      <b style={{ display: "block", fontSize: 12.5, color: "#F9F7F2" }}>{name}</b>
      <span style={{ display: "block", fontSize: 10.5, fontWeight: 700, color: "#C8D9A7" }}>{role}</span>
    </div>
  );
}

function Banner({ img, caption, size }: { img: string; caption: string; size: number }) {
  return (
    <div style={{ position: "relative", height: 160, borderRadius: 22, overflow: "hidden", background: "#22453C" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, rgba(25,50,49,.82), rgba(25,50,49,.05) 75%)" }} />
      <div className="rv-serif" style={{ position: "absolute", left: 18, bottom: 14, fontSize: size, color: "#C8D9A7" }}>{caption}</div>
    </div>
  );
}

function QHead({ n, left, title, hint }: { n: number; left: string; title: string; hint?: string }) {
  return (
    <>
      <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 10 }}>
        <span className="rv-serif" style={{ fontSize: 40, lineHeight: 1, color: "#C9A84C" }}>0{n}</span>
        <span className="rv-eye">of 04 {MID} {left}</span>
      </div>
      <h2 className="rv-h" style={{ marginTop: 6 }}>{title}</h2>
      {hint && <p className="rv-p">{hint}</p>}
    </>
  );
}

function Stepper({ label, what, onDown, onUp }: { label: string; what: string; onDown: () => void; onUp: () => void }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <button type="button" className="rv-nub" onClick={onDown} aria-label={`Decrease ${what}`}>{MINUS}</button>
      <span style={{ textAlign: "center", fontSize: 12, fontWeight: 800, letterSpacing: ".12em", color: "rgba(25,50,49,.55)" }}>{label}</span>
      <button type="button" className="rv-nub" onClick={onUp} aria-label={`Increase ${what}`}>+</button>
    </div>
  );
}
