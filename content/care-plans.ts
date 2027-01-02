// content/care-plans.ts
// All copy and image paths for the /care-plans page (non-GLP-1 medical weight
// loss care plans: Lean Start 3 months, Lean Pro 6 months, plus the separate
// assessment and doctor consultation). No strings in components.
//
// Pure ASCII: unicode via \u escapes (ARCHITECTURE.md s12). Rupee = \u20B9,
// em dash = \u2014, en dash = \u2013, middle dot = \u00B7, times = \u00D7.
//
// Prices are NEVER the source of truth here. They come from SubscriptionPlan
// rows with medicationType CARE_PLAN (scripts/seed-care-plans.ts, editable in
// Admin > Plans > Care Plans). The fallbackPrice values below are only shown
// while plans load or if the rows do not exist yet; checkout stays disabled
// until a real plan id is available.
//
// Wording follows the Terms, Refund Policy and Privacy Policy of 15 Dec 2026:
// "Six-Month Results Promise" (first six-month plan only), medicines and
// nutraceuticals billed separately, no guaranteed outcome.

import { experts as homeExperts, howWeWork, protocolFlow } from "@/content/home-v2";

export const CARE_PLAN_TYPE = "CARE_PLAN";

export { WA_LINK, SUPPORT_PHONE, SUPPORT_EMAIL, press } from "@/content/campaign";

export type CareKey = "start" | "pro" | "assess" | "consult";

/** Which DB row is which tile. Matched on duration first, then on name, so an
 *  admin can rename a plan without breaking the page. */
export function careKeyOf(p: { name: string; durationDays: number }): CareKey {
  if (p.durationDays >= 180) return "pro";
  if (p.durationDays >= 90) return "start";
  if (/assess/i.test(p.name)) return "assess";
  return "consult";
}

export const hero = {
  kicker: "DOCTOR-LED \u00B7 MEDICAL WEIGHT LOSS",
  title: "Doctor-Led Medical Weight Loss Care Plans",
};

export type CareTile = {
  key: CareKey;
  duration: string;
  name: string;
  badge?: string;
  priceNote: string;
  fallbackPrice: number;
  tag: string;
  label: string;
  includesTitle: string;
  includes: string[];
  poster: string;
  posterCaption: string;
};

export const tiles: CareTile[] = [
  {
    key: "start",
    duration: "3 Months",
    name: "Lean Start \u00B7 care plan",
    priceNote: "incl. taxes",
    fallbackPrice: 18998,
    tag: "INCL. TAX",
    label: "Lean Start \u00B7 3-month care plan",
    includesTitle: "LEAN START INCLUDES",
    includes: [
      "Comprehensive blood test \u00D7 1",
      "Doctor consultations \u00D7 3",
      "Dietitian consultations \u00D7 6",
      "Smart scale (yours to keep)",
      "Cult Pass Home",
      "Regular follow-ups",
    ],
    poster: "/care-plans/poster-lean-start.webp",
    posterCaption: "Lean Start \u2014 3 months",
  },
  {
    key: "pro",
    duration: "6 Months",
    name: "Lean Pro \u00B7 care plan",
    badge: "10% RESULTS PROMISE",
    priceNote: "incl. taxes",
    fallbackPrice: 28998,
    tag: "INCL. TAX",
    label: "Lean Pro \u00B7 6-month care plan",
    includesTitle: "LEAN PRO INCLUDES",
    includes: [
      "Comprehensive blood test \u00D7 2",
      "Doctor consultations \u00D7 8",
      "Unlimited dietitian support",
      "Smart scale (yours to keep)",
      "Cult Pass Home for 6 months",
      "Dedicated health coach",
      "10% Results Promise on your first six-month plan (T&C apply)",
    ],
    poster: "/care-plans/poster-lean-pro.webp",
    posterCaption: "Lean Pro \u2014 6 months",
  },
  {
    key: "assess",
    duration: "Weight Loss Assessment",
    name: "Blood test, doctor consultation & health coach call",
    priceNote: "separate from plans",
    fallbackPrice: 1399,
    tag: "STEP ONE",
    label: "Weight loss assessment",
    includesTitle: "ASSESSMENT INCLUDES",
    includes: [
      "60+ parameter blood test, incl. PCOS/PCOD, amylase and cortisol",
      "Doctor consultation",
      "Health coach call",
    ],
    poster: "/care-plans/poster-assessment.webp",
    posterCaption: "Weight loss assessment",
  },
  {
    key: "consult",
    duration: "Doctor Consultation",
    name: "One-on-one consultation with a doctor",
    priceNote: "separate from plans",
    fallbackPrice: 449,
    tag: "CONSULT",
    label: "Doctor consultation",
    includesTitle: "CONSULTATION INCLUDES",
    includes: [
      "One-on-one doctor consultation (MD Internal Medicine or obesity super specialist)",
    ],
    poster: "/care-plans/step-2-doctor-consultation.webp",
    posterCaption: "Doctor consultation",
  },
];

export const DEFAULT_TILE: CareKey = "pro";

export const terms: { text: string; link?: { label: string; href: string } }[] = [
  {
    text: "A care plan is purchased after your blood test and doctor consultation. Your doctor tells you whether any medicine is recommended before you choose a plan.",
  },
  {
    text: "Medicines are an add-on and are not included in the plan price. You can order them through us or source them yourself.",
  },
  {
    text: "The Six-Month Results Promise applies to your first Lean Pro plan only: if you meet its requirements and lose less than 10% of your starting weight, you get a full refund of the plan fee.",
    link: { label: "T&C apply", href: "/care-plans/refund-policy" },
  },
];

// Care-plan policies (15 Dec 2026), separate from the GLP-1 programme's pages.
export const legalLinks = [
  { label: "Terms and Conditions", href: "/care-plans/terms" },
  { label: "Refund Policy", href: "/care-plans/refund-policy" },
  { label: "Privacy Policy", href: "/care-plans/privacy-policy" },
];

export const disclaimer =
  "Medicines are prescribed solely by a licensed medical practitioner, based on their assessment. Medicine or nutraceuticals might or might not be prescribed. Individual results vary. This programme is not a substitute for medical diagnosis or treatment.";

// ---- Protocol graphic (animated, after the plan selector) ----
// Artwork: public/care-plans/protocol-graphic.html. Its words are drawn into
// the SVG, so they cannot be edited here.
export const protocolGraphic = {
  src: "/care-plans/protocol-graphic.html",
  label: "A weight management protocol built for you",
  note: "Medicines, if prescribed, are an add-on and billed separately. Individual results vary.",
};

// ---- Explainer video (right after the plans) ----
export const explainerVideo = {
  // Same video and poster as the home page, so visitors who saw it there
  // load it from cache.
  src: howWeWork.videoSrc,
  poster: howWeWork.poster,
  label: howWeWork.videoLabel,
  headingLead: "A quick video on",
  headingAccent: "how Lean Protocol works.",
  // Same tag value as the home page (content/home-v2.ts, protocolFlow.priceTag).
  priceTag: protocolFlow.priceTag,
  fallback: "Your browser cannot play this video.",
  note: "Medicines, if prescribed, are an add-on and billed separately. Individual results vary.",
};

// ---- Google rating + review screenshots (above the FAQ) ----
// Rating and count read from the Google Maps listing on 19 Dec 2026.
// Update both when the listing changes.
export const googleReviews = {
  label: "Lean Protocol reviews on Google",
  titleA: "Loved on",
  titleB: "Google.",
  sub: "Real reviews from people on their Lean Protocol journey.",
  rating: "4.7",
  countLabel: "39 Google reviews",
  srLabel: "Rated 4.7 out of 5 from 39 Google reviews. Opens Google Maps.",
  href: "https://maps.google.com/?cid=4788214182328946993",
  shots: [
    { src: "/care-plans/review-harpreet.webp", w: 760, h: 492, alt: "5-star Google review by harpreet bnb: I had a wonderful experience with lean protocol!! Their team is highly professional, supportive, and motivating. The guidance and personalised approach made my weight loss journey much easier and more effective. I truly appreciate their dedication, regular follow-ups, and encouragement throughout the process. Highly recommended to anyone looking to achieve their fitness and weight loss goals!" },
    { src: "/care-plans/review-ansh-kaushik.webp", w: 760, h: 395, alt: "5-star Google review by Ansh Kaushik: Been with Lean Protocol for about 4 months and it is the first thing that has actually worked for me. Lost weight without feeling miserable. The support side is what kept me going." },
    { src: "/care-plans/review-vishwas.webp", w: 760, h: 313, alt: "5-star Google review by Vishwas: Great experience with Lean Protocol. The team is knowledgeable, responsive and focused on helping clients achieve their goals." },
    { src: "/care-plans/review-saurav-jha.webp", w: 760, h: 360, alt: "5-star Google review by Saurav Jha: Started this after a friend recommended it. Lost around 4.5 kg so far, and not starving like in other diets." },
    { src: "/care-plans/review-swastik-srivastava.webp", w: 760, h: 311, alt: "5-star Google review by Swastik Srivastava: Reviewing after 4 months of use. Lost nothing in the first month, then the dosage was escalated and now 8 kg down. Somewhat satisfied." },
    { src: "/care-plans/review-ujjawal-singh.webp", w: 760, h: 438, alt: "5-star Google review by Ujjawal Singh: They help with diet well. When you feel nauseous you might feel helpless; the doctor gives antacids and PPIs. My body took a while to adjust." },
  ],
  note: "Screenshots of public Google reviews; review text is unedited. Reviews come from members across our programmes. Individual results vary.",
};

// ---- Metrics (same section as the pro page) ----
// The figures and the featured story come from the GLP-1 programme
// (content/campaign.ts), so a visible note says so, as on the stories section.
export { proof, featuredStory, RESULTS_DISCLAIMER } from "@/content/campaign";
export const proofNote =
  "Figures and the featured story are from members of our GLP-1 programme.";

// ---- How it works (scroll-driven step cards) ----
export const how = {
  kicker: "HOW WE DO IT",
  titleA: "Scientific. Step by step.",
  titleB: "Evidence-led.",
  sub: "Seven steps, one care team. Every step is coordinated by Lean Protocol.",
  subMobile: "Seven steps \u2014 swipe through them.",
  disclaimer:
    "Results vary. Treatment and outcomes depend on individual medical assessment. Medicine is prescribed only when the doctor finds it clinically appropriate.",
};

// pos (optional): CSS object-position for the photo when the card crops it.
// Step 05 is anchored to the top so the face is never cut off.
export const steps: { num: string; title: string; text: string; img: string; pos?: string }[] = [
  { num: "01", title: "Blood test", text: "60+ parameters with Redcliffe Labs", img: "/care-plans/step-1-blood-test.webp" },
  { num: "02", title: "Doctor consultation", text: "MD Internal Medicine or obesity super specialist doctors", img: "/care-plans/step-2-doctor-consultation.webp" },
  { num: "03", title: "Personalised care plan", text: "Personalised 3 or 6-month care plan designed around your metabolic health", img: "/care-plans/step-3-care-plan.webp" },
  { num: "04", title: "Dietitian consultation", text: "A certified dietitian plans your day-to-day nutrition", img: "/care-plans/step-4-dietitian.webp" },
  { num: "05", title: "Smart scale and Cult Pass Home", text: "25+ parameters, plus Cult Pass Home for workouts", img: "/care-plans/step-5-smart-scale.webp", pos: "50% 0%" },
  { num: "06", title: "Dedicated health coach throughout your journey", text: "Regular follow-ups to keep you on track", img: "/care-plans/step-6-health-coach.webp" },
  { num: "07", title: "A leaner you", text: "Steady, sustainable progress with your care team beside you", img: "/journey/journey5.webp" },
];

// ---- Step explainer ----
export const explainer = {
  kicker: "WHAT HAPPENS AT EACH STEP",
  titleA: "Everything you get,",
  titleB: "explained.",
  items: [
    { num: "01", title: "Comprehensive blood test", text: "A 60+ parameter test with Redcliffe Labs, including PCOS/PCOD, amylase and cortisol." },
    { num: "02", title: "Doctor consultation", text: "An MD Internal Medicine doctor or obesity super specialist reviews your reports. Medicine only if the doctor advises it." },
    { num: "03", title: "Personalised care plan around your medical assessment", text: "Built on your reports and doctor\u2019s assessment: 3 months (Lean Start) or 6 months (Lean Pro)." },
    { num: "04", title: "Dietitian consultation", text: "A certified dietitian plans your nutrition around your reports and the food you eat." },
    { num: "05", title: "Smart scale and Cult Pass Home", text: "An app-connected smart scale tracks 25+ parameters daily. Both plans include Cult Pass Home." },
    { num: "06", title: "Dedicated health coach throughout your journey", text: "A dedicated health coach on Lean Pro; regular care-team follow-ups on Lean Start." },
  ],
};

// ---- Stories ----
// The existing member stories come from the GLP-1 programme. They are shown
// with a visible note saying so (decision 15 Dec 2026), until care-plan member
// stories exist.
export { stories } from "@/content/campaign";
export const storiesNote =
  "Stories shown are from members of our GLP-1 programme. *Individual results may vary.";

// ---- Experts ----
// The same team, names, roles and photos as the main website's "Meet the
// experts" section (content/home-v2.ts), so the two never drift apart.
export const experts = homeExperts.people;

export { brandLogos } from "@/content/campaign";

// ---- Assessment section ----
export const assessmentSection = {
  kicker: "STILL CONFUSED IF THIS IS RIGHT FOR YOU?",
  kickerMobile: "STILL NOT SURE?",
  titleA: "Start with an",
  titleB: "assessment.",
  sub: "Your doctor tells you what you need before you choose a care plan. The assessment is priced separately from the plans.",
  points: [
    { n: "1", title: "60+ parameter blood test", text: "Including PCOS/PCOD, amylase and cortisol parameters." },
    { n: "2", title: "Doctor consultation", text: "An MD Internal Medicine doctor or obesity super specialist reviews your reports." },
    { n: "3", title: "Health coach call", text: "Understand your plan options and next steps." },
  ],
  cta: "Book assessment",
  image: "/care-plans/assessment-doctor.webp",
  imageAlt: "Doctor reviewing blood test reports",
};

// ---- FAQ ----
export const faqs = [
  {
    q: "Do these care plans include medicines or GLP-1 injections?",
    a: "No medicine is included in either plan. If your doctor considers it appropriate, they may recommend oral medicines or GLP-1 treatment. Medicines are always an add-on, paid for separately, and you can choose your pharmacy.",
  },
  {
    q: "What is included in the \u20B91,399 assessment?",
    a: "A 60+ parameter blood test, a doctor consultation and a health coach call. The assessment is priced separately from the care plans.",
  },
  {
    q: "Will I be prescribed medicine?",
    a: "Only if your doctor decides it is right for you, and you will know before you choose a plan. Medicines are an add-on, paid for separately. You can order them through us or source them yourself.",
  },
  {
    q: "What is the difference between Lean Start and Lean Pro?",
    a: "Lean Pro runs for 6 months and adds a second blood test, more doctor consultations, unlimited dietitian support, a dedicated health coach and the 10% Results Promise. Both plans include the smart scale and Cult Pass Home.",
  },
  {
    q: "Do I keep the smart scale?",
    a: "Yes. The smart scale is yours to keep. It connects with the application and tracks 25+ parameters every day.",
  },
  {
    q: "How does the 10% Results Promise work?",
    a: "It applies to your first Lean Pro plan. If you complete the plan, meet the monthly doctor and dietitian visits, scale-reading and meal-logging requirements, and lose less than 10% of your starting weight, we refund the full plan fee. Separate bookings, medicines and nutraceuticals are not covered. Full terms are in the Refund Policy.",
  },
];

// ---- Final CTA + footer ----
export const finalCta = {
  title: "Your first step?",
  accent: "An assessment.",
  primary: "Book assessment \u2192",
  secondary: "Back to plans",
};

export const footer = {
  blurb: "Doctor-led medical weight loss care, planned around you.",
  disclaimer:
    "Treatment decisions are made solely by a licensed physician. Medicines, if prescribed, are supplied by external pharmacy partners and billed separately. Some images may be AI-created. Individual results vary. This programme is not a substitute for medical diagnosis or treatment.",
  resultsPromiseHref: "/care-plans/refund-policy",
};
