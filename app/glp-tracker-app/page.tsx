import Image from "next/image";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { Metadata } from "next";

/* /glp-tracker-app - the page for the mobile app, built from the approved
   design draft (canvas: "GLP tracker app page").

   Look: deliberately different from the rest of the site. Warm pearl
   background, Space Grotesk headings, the app's own gold as the accent,
   real app screenshots in tilted phone frames with flat colour-block
   shadows, one section per app area.

   CLAIMS RULES (public page, health product):
   - no medicine brand names anywhere, screenshots included (the Programme
     screenshot ships with the medicine value redacted)
   - no weight-loss promises; screenshots carry sample data and say so
   - the app supports treatment a doctor prescribes; it does not prescribe */

const PLAY_URL = "https://play.google.com/store/apps/details?id=in.leanprotocol.patient";
/* The iPhone listing, live since Dec 2026. The App Store
   buttons stay hidden while this is empty. */
const APP_STORE_URL = "https://apps.apple.com/in/app/lean-protocol/id6818145413";

const INK = "#1F3029";
const PEARL = "#F1ECE6";
const SAGE = "#D7E3C2";
const SAND = "#E7DFBF";
const GOLD = "#C9A34C";
const MUTED = "#5a5f58";
const GROTESK = "'Space Grotesk', 'Inter', sans-serif";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/glp-tracker-app" },
  title: "GLP Tracker App: Doctor-Led Weight Care in Your Pocket | Lean Protocol",
  description:
    "The Lean Protocol app for people on doctor-prescribed GLP treatment: log weight and doses, follow your dose plan and diet, watch the course and earn points. Free on Google Play and the App Store.",
  openGraph: {
    images: ["/og-image.jpg"],
  },
};

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Lean Protocol",
  operatingSystem: "Android, iOS",
  applicationCategory: "HealthApplication",
  installUrl: PLAY_URL,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  publisher: { "@type": "Organization", name: "Lean Protocol" },
};

type Shot = { src: string; alt: string; w: number; h: number };

const SHOTS: Record<string, Shot> = {
  welcome: {
    src: "/glp-app/welcome.jpg",
    alt: "The app's welcome screen: Lean Protocol, weight care properly supervised",
    w: 720, h: 1280,
  },
  home: {
    src: "/glp-app/home.jpg",
    alt: "Home tab: today's weight, BMI and goal, one-tap logging, and streaks for weigh-ins, doses and diet",
    w: 738, h: 1600,
  },
  programme: {
    src: "/glp-app/programme.jpg",
    alt: "Programme tab: the dose plan with doses taken per level, and the prescription details with the medicine name hidden",
    w: 720, h: 1280,
  },
  progress: {
    src: "/glp-app/progress.jpg",
    alt: "Progress tab: weekly change, and a chart of fifteen weigh-ins across the whole journey",
    w: 720, h: 1280,
  },
  diet: {
    src: "/glp-app/diet.jpg",
    alt: "The diet plan: a nutritionist-written day of meals with protein and calories, and a record button",
    w: 720, h: 1280,
  },
  courses: {
    src: "/glp-app/courses.jpg",
    alt: "Courses tab: the GLP-1 essentials video course with the first chapter ready to watch",
    w: 720, h: 1280,
  },
  points: {
    src: "/glp-app/points.jpg",
    alt: "Points screen: points in the account, coins earned through the week, and today's coin tasks",
    w: 738, h: 1600,
  },
  shop: {
    src: "/glp-app/shop.jpg",
    alt: "The rewards shop: points buy a kitchen scale, an extra nutritionist or doctor call, or a blood test",
    w: 738, h: 1600,
  },
};

function Phone({
  shot, tilt, shadow, width = 272, caption,
}: { shot: Shot; tilt: number; shadow: string; width?: number; caption?: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          transform: `rotate(${tilt}deg)`,
          width,
          borderRadius: 40,
          background: INK,
          padding: 10,
          boxShadow: `${tilt > 0 ? 18 : -18}px 24px 0 0 ${shadow}`,
        }}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          sizes="(max-width: 640px) 70vw, 272px"
          style={{ display: "block", width: "100%", height: "auto", borderRadius: 30 }}
        />
      </div>
      {caption ? (
        <p style={{ margin: "22px 0 0", maxWidth: "32ch", textAlign: "center", fontSize: 12, lineHeight: 1.5, color: "#6e675c" }}>
          {caption}
        </p>
      ) : null}
    </div>
  );
}

const SECTIONS: Array<{
  n: string; tag: string; heading: string; body: string;
  shot: Shot; tagBg: string; shadow: string; caption?: string;
}> = [
  {
    n: "01", tag: "01 \u00B7 HOME", heading: "Today, at a glance",
    body: "Weight, BMI and your daily check-in at a glance. Streaks for weigh-ins, doses and diet days keep the chain going.",
    shot: SHOTS.home, tagBg: SAGE, shadow: SAND,
  },
  {
    n: "02", tag: "02 \u00B7 PROGRAMME", heading: "Your plan, step by step",
    body: "Your dose plan with every level and every dose taken, so you always know where you are. Your prescription, your doctor and its validity sit on the same screen.",
    shot: SHOTS.programme, tagBg: SAND, shadow: SAGE,
    caption: "Example screenshot with sample data \u2014 not a real patient's plan or prescription.",
  },
  {
    n: "03", tag: "03 \u00B7 PROGRESS", heading: "The whole journey, one chart",
    body: "Every weigh-in on one line \u2014 two weeks, a month, or all of it. This week's change and your goal, right on top.",
    shot: SHOTS.progress, tagBg: SAGE, shadow: GOLD,
  },
  {
    n: "04", tag: "04 \u00B7 YOUR DIET", heading: "Written for you, meal by meal",
    body: "A day of real Indian meals planned by your nutritionist, with protein and calories counted for you. Record each meal as you go.",
    shot: SHOTS.diet, tagBg: SAND, shadow: SAND,
  },
  {
    n: "05", tag: "05 \u00B7 COURSES", heading: "Understand your treatment",
    body: "GLP-1 essentials in the app: the science, your options, side effects and diet. The full master class goes deeper, chapter by chapter.",
    shot: SHOTS.courses, tagBg: SAGE, shadow: SAGE,
  },
];

function StoreButtons({ dark }: { dark: boolean }) {
  const primary: React.CSSProperties = dark
    ? { background: SAGE, color: INK }
    : { background: INK, color: PEARL };
  const secondary: React.CSSProperties = dark
    ? { background: PEARL, color: INK }
    : { border: `1.5px solid ${INK}`, color: INK };
  return (
    <>
      <a href={PLAY_URL} style={{ display: "inline-block", textDecoration: "none", fontWeight: 700, fontSize: 16, padding: "16px 30px", borderRadius: 16, ...primary }}>
        Get it on Google Play
      </a>
      {APP_STORE_URL ? (
        <a href={APP_STORE_URL} style={{ display: "inline-block", textDecoration: "none", fontWeight: 700, fontSize: 16, padding: "15px 28px", borderRadius: 16, ...secondary }}>
          Download on the App Store
        </a>
      ) : null}
    </>
  );
}

export default function Page() {
  return (
    <section style={{ background: PEARL, color: INK }}>
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Header />

      {/* hero */}
      <div style={{ position: "relative", overflow: "hidden", padding: "72px 24px 84px" }}>
        <div aria-hidden style={{ position: "absolute", right: -140, top: -120, width: 520, height: 520, borderRadius: 999, background: SAND }} />
        <div style={{ position: "relative", maxWidth: 1120, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
          <div style={{ flex: "1 1 480px", minWidth: 0 }}>
            <h1 style={{ margin: 0, display: "inline-block", background: INK, color: PEARL, fontSize: 12.5, fontWeight: 700, letterSpacing: "0.18em", padding: "9px 18px", borderRadius: 999 }}>
              GLP TRACKER APP
            </h1>
            <p style={{ margin: "26px 0 0", fontFamily: GROTESK, fontSize: "clamp(42px,6vw,70px)", lineHeight: 1.0, letterSpacing: "-0.03em", fontWeight: 700 }}>
              Your treatment,<br />
              <span style={{ background: SAGE, padding: "0 14px", borderRadius: 14 }}>tracked.</span>
            </p>
            <p style={{ margin: "24px 0 0", maxWidth: "42ch", fontSize: 18, lineHeight: 1.55, color: MUTED }}>
              Weight care, properly supervised &mdash; your programme, progress, diet and course in one app.
            </p>
            <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
              <StoreButtons dark={false} />
              <span style={{ fontSize: 13.5, color: MUTED }}>Free &middot; Adults 18+</span>
            </div>
          </div>
          <div style={{ flex: "0 1 330px", display: "flex", justifyContent: "center" }}>
            <Phone shot={SHOTS.welcome} tilt={3} shadow={GOLD} width={280} />
          </div>
        </div>
      </div>

      {/* the app, one section per area */}
      {SECTIONS.map((s, i) => (
        <div key={s.n} style={{ position: "relative", overflow: "hidden", padding: "76px 24px" }}>
          <div
            aria-hidden
            style={{ position: "absolute", [i % 2 === 0 ? "left" : "right"]: 10, top: 24, fontFamily: GROTESK, fontSize: 240, lineHeight: 1, fontWeight: 700, color: "rgba(31,48,41,.05)" }}
          >
            {s.n}
          </div>
          <div
            style={{
              position: "relative", maxWidth: 1060, margin: "0 auto", display: "flex",
              flexDirection: i % 2 === 0 ? "row" : "row-reverse",
              flexWrap: "wrap", gap: 56, alignItems: "center",
            }}
          >
            <div style={{ flex: "1 1 420px", minWidth: 0 }}>
              <div style={{ display: "inline-block", background: s.tagBg, color: INK, fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", padding: "7px 14px", borderRadius: 999 }}>
                {s.tag}
              </div>
              <h2 style={{ margin: "16px 0 0", fontFamily: GROTESK, fontSize: "clamp(32px,4vw,44px)", letterSpacing: "-0.02em", fontWeight: 700 }}>
                {s.heading}
              </h2>
              <p style={{ margin: "14px 0 0", maxWidth: "46ch", fontSize: 17, lineHeight: 1.6, color: MUTED }}>
                {s.body}
              </p>
            </div>
            <div style={{ flex: "0 1 310px", display: "flex", justifyContent: "center" }}>
              <Phone shot={s.shot} tilt={i % 2 === 0 ? -2.5 : 2.5} shadow={s.shadow} caption={s.caption} />
            </div>
          </div>
        </div>
      ))}

      {/* points band */}
      <div style={{ position: "relative", overflow: "hidden", background: "#EDE3CB", padding: "76px 24px", marginTop: 16 }}>
        <div aria-hidden style={{ position: "absolute", right: 10, top: 24, fontFamily: GROTESK, fontSize: 240, lineHeight: 1, fontWeight: 700, color: "rgba(31,48,41,.06)" }}>
          06
        </div>
        <div style={{ position: "relative", maxWidth: 1060, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-block", background: INK, color: SAND, fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", padding: "7px 14px", borderRadius: 999 }}>
            06 &middot; POINTS
          </div>
          <h2 style={{ margin: "16px auto 0", fontFamily: GROTESK, fontSize: "clamp(32px,4vw,44px)", letterSpacing: "-0.02em", fontWeight: 700 }}>
            Earn as you go
          </h2>
          <p style={{ margin: "14px auto 0", maxWidth: "56ch", fontSize: 17, lineHeight: 1.6, color: MUTED }}>
            Every weigh-in, dose and lesson collects coins, and showing up builds streaks. Spend them in the shop on real things &mdash; an extra call with your nutritionist or doctor, a blood test, gifts.
          </p>
          <div style={{ marginTop: 44, display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "center", alignItems: "flex-start" }}>
            <Phone shot={SHOTS.points} tilt={-2.5} shadow={GOLD} />
            <Phone shot={SHOTS.shop} tilt={2.5} shadow={SAGE} />
          </div>
        </div>
      </div>

      {/* steps */}
      <div style={{ padding: "40px 24px 24px" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
          {["2-minute eligibility check", "A licensed doctor decides with you", "Track it all in the app"].map((t, i) => (
            <div key={t} style={{ display: "flex", gap: 12, alignItems: "center", background: INK, color: PEARL, borderRadius: 999, padding: "13px 24px" }}>
              <span style={{ fontFamily: GROTESK, fontSize: 20, fontWeight: 700, color: SAGE }}>{i + 1}</span>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* closing card */}
      <div style={{ padding: "48px 24px 72px" }}>
        <div style={{ position: "relative", overflow: "hidden", maxWidth: 1060, margin: "0 auto", background: INK, borderRadius: 36, padding: "64px 32px", textAlign: "center" }}>
          <div aria-hidden style={{ position: "absolute", left: -70, bottom: -110, width: 260, height: 260, borderRadius: 999, background: GOLD, opacity: 0.9 }} />
          <div aria-hidden style={{ position: "absolute", right: -60, top: -100, width: 220, height: 220, borderRadius: 999, background: "#33493d" }} />
          <div style={{ position: "relative" }}>
            <h2 style={{ margin: 0, fontFamily: GROTESK, fontSize: "clamp(32px,4vw,44px)", letterSpacing: "-0.02em", fontWeight: 700, color: PEARL }}>
              Start tracking today
            </h2>
            <p style={{ margin: "14px 0 0", fontSize: 15.5, color: "#b8c4b4" }}>
              Your record is visible only to your care team. Download, correct or delete it any time.
            </p>
            <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
              <StoreButtons dark={true} />
              <a href="/programme" style={{ display: "inline-block", border: "1.5px solid rgba(241,236,230,.35)", color: PEARL, textDecoration: "none", fontWeight: 600, fontSize: 16, padding: "15px 28px", borderRadius: 16 }}>
                Explore the programme
              </a>
            </div>
            <p style={{ margin: "32px auto 0", maxWidth: "64ch", fontSize: 12, lineHeight: 1.6, color: "#93a194" }}>
              The app supports treatment prescribed by your own doctor. It does not prescribe medicines and does not replace medical advice. Prescription decisions are made only by a licensed doctor, and results vary from person to person. App screens shown on this page are example screenshots with sample data, not a real patient's record.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
