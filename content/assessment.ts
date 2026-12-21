// content/assessment.ts
// Copy, price and constants for /assessment, the Rs 1,699 medical assessment
// landing page (components/assessment). Strings live here, not in components,
// as on care-plans. The amount charged is ASSESSMENT_AMOUNT_INR, set on the
// server in /api/assessment/order - nothing the browser sends can change it.

/* ---- Price and order ---- */
export const ASSESSMENT_AMOUNT_INR = 1699;
/* Stored in the Razorpay order (and the Checkout notes). /verify, /failed and
   the Razorpay webhook only act on orders that carry it. */
export const ASSESSMENT_ORDER_SOURCE = "assessment-1699";
/* Shown in Razorpay Checkout and sent to TeleCRM with the payment. */
export const ASSESSMENT_PLAN_LABEL = "Medical Assessment (Rs 1,699)";

/* ---- TeleCRM `source` for each form ---- */
export const LEAD_SOURCE_POPUP = "assessment-1699-popup";
export const LEAD_SOURCE_BOOK = "assessment-1699-book";
export const LEAD_SOURCES = [LEAD_SOURCE_POPUP, LEAD_SOURCE_BOOK] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

/* The corner pop-up opens this long after the page loads, once per visit. */
export const POPUP_DELAY_MS = 4000;

export const priceLabel = "\u20B91,699";

/* ---- Policies ----
   The care-plans policy pages, taken verbatim from the approved documents of
   15 Dec 2026 (content/legal/care-plans-*.ts). They cover standalone
   assessment bookings. Everything this page says about refunds, results,
   medicines, privacy and contact follows them. */
export const LEGAL = {
  terms: "/care-plans/terms",
  privacy: "/care-plans/privacy-policy",
  refund: "/care-plans/refund-policy",
  email: "support@leanprotocol.in",
  phone: "+91 96504 91267",
  phoneHref: "tel:+919650491267",
};

/* ---- Hero ---- */
export const hero = {
  pill: "DOCTOR-LED \u00B7 MEDICALLY BACKED \u00B7 MADE FOR INDIA",
  titleA: "Find the",
  titleAccent: "root cause",
  titleB: "before deciding on a plan.",
  sub: "One 60+ parameter blood test at home. Three expert consultations. One root cause analysis. Then a 6-month care roadmap built around what your care team finds.",
  priceTitle: "One-time medical assessment",
  priceNote: "Medicines, if prescribed, billed separately",
  cta: "Book my assessment",
  disclaimer: "Medicines only if your doctor finds them clinically appropriate, and billed separately. Results vary.",
  image: { src: "/assessment/hero-care-team.webp", w: 1122, h: 1402, alt: "Lean Protocol doctor and dietitian" },
  chipA: { title: "Report usually in 24 hours", sub: "60+ parameter blood test" },
  chipB: { title: "One care team", sub: "Doctor \u00B7 Health coach \u00B7 Dietitian" },
};

export const trust = [
  { icon: "clock", label: "Report usually within 24 hours" },
  { icon: "doctor", label: "DM Endocrinology & MD Internal Medicine doctors" },
  { icon: "lab", label: "Redcliffe Labs or NABL-accredited labs" },
  { icon: "home", label: "Home sample collection in supported locations" },
] as const;

/* ---- Explainer video (same file and poster as the home page) ---- */
export const video = {
  eyebrow: "45-SECOND EXPLAINER",
  titleA: "A quick video on",
  titleAccent: "how we work.",
  sub: "From one blood test to your 6-month care roadmap.",
  src: "/lp-assets/how-we-work.mp4",
  poster: "/lp-assets/how-we-work-poster.webp",
  label: "Explainer video: how the Lean Protocol medical assessment works",
  fallback: "Your browser cannot play this video.",
};

/* ---- Steps ---- */
export const stepsIntro = {
  eyebrow: "THE ASSESSMENT, STEP BY STEP",
  titleA: "One test. Three experts.",
  titleAccent: "One root cause.",
};

/* Flowchart on phones (components/assessment/assessment-flow-phone.tsx):
   short labels under the icons, and the caption card under the chart. The
   caption follows the five stages as the light travels; a tapped step shows
   its own caption. Wording follows the step rows below. */
export const flowPhone = {
  hint: "Tap any step to trace its path.",
  labels: {
    test: "Home blood test",
    panel: "Hormone report",
    history: "Medical history",
    life: "Lifestyle analysis",
    doctor: "Doctor",
    coach: "Health coach",
    diet: "Dietitian",
    root: "Root cause analysis",
    plan: "6-month roadmap",
  },
  stages: [
    { title: "At-Home Metabolic Blood Test", text: "A 60+ parameter blood test, with your sample collected at home in supported locations." },
    { title: "Three things we study", text: "Your hormonal and metabolic report, your medical history and your lifestyle." },
    { title: "Three experts, one team", text: "Your doctor, health coach and dietitian each go through one part with you." },
    { title: "Root Cause Analysis", text: "All three findings come together to show the factors most likely driving your weight." },
    { title: "6 Months Care Roadmap", text: "Your care team turns the root cause into a plan for the next 6 months, and each expert owns their part of it." },
  ],
  steps: {
    panel: { title: "Hormonal and Metabolic Report", text: "How your hormones and metabolism affect your weight. Your doctor takes you through it." },
    history: { title: "Medical History", text: "Your past conditions, medicines and family history. Your health coach takes you through it." },
    life: { title: "Lifestyle Analysis", text: "How you eat, sleep and move each day. Your dietitian takes you through it." },
    doctor: { title: "Doctor Consultation", text: "A specialist doctor goes through your hormonal and metabolic report with you." },
    coach: { title: "Health Coach", text: "A health coach goes over your medical history with you." },
    diet: { title: "Dietitian Consultation", text: "A dietitian looks at your daily habits with you." },
  },
  labNote: "Your blood test is done by our renowned partner, Redcliffe Labs, or by the best diagnostic lab at your pin code.",
};

export type Step = {
  no: string;
  eyebrow: string;
  titleA: string;
  titleAccent: string;
  body: string;
  points: Array<string | { lead: string; text: string }>;
  image: { src: string; alt: string };
  chip: string;
  chipAt: "tl" | "tr" | "bl";
};

export const steps: Step[] = [
  {
    no: "01",
    eyebrow: "AT HOME \u00B7 60+ PARAMETERS",
    titleA: "Metabolic",
    titleAccent: "blood test",
    body: "In supported locations, your sample is collected at home by our diagnostics partner, Redcliffe Labs, or a NABL-accredited lab at your pin code. The report usually reaches you and your care team within 24 hours.",
    points: ["No clinic visit, no queue", "Detailed hormonal and metabolic markers", "Your results then split into three tracks, one for each expert"],
    image: { src: "/assessment/step-1-blood-test.webp", alt: "A phlebotomist collecting a blood sample from the patient on her sofa at home" },
    chip: "60+ parameters \u00B7 Report usually in 24 hours",
    chipAt: "bl",
  },
  {
    no: "02",
    eyebrow: "HORMONAL & METABOLIC REPORT",
    titleA: "Doctor",
    titleAccent: "consultation",
    body: "A DM Endocrinologist or MD Internal Medicine doctor assesses your hormonal and metabolic report with you, explains what each finding means and flags anything that needs attention.",
    points: ["One-on-one report assessment by a specialist", "Whether medication is right for you, decided clinically", "Your questions answered in plain language"],
    image: { src: "/assessment/step-2-doctor-consultation.webp", alt: "The patient on a video consultation with her doctor at home, with her printed report beside the laptop" },
    chip: "DM Endocrinology \u00B7 MD Internal Medicine",
    chipAt: "tr",
  },
  {
    no: "03",
    eyebrow: "MEDICAL HISTORY",
    titleA: "Health coach",
    titleAccent: "assessment",
    body: "Your health coach goes through your medical history in detail: past and current conditions, medicines, family history and what you have already tried to lose weight.",
    points: ["Your complete medical history in one place", "Regular follow-ups", "Programme guidance (a coach does not diagnose or prescribe)"],
    image: { src: "/assessment/step-3-health-coach.webp", alt: "A health coach taking notes on a video call with the patient" },
    chip: "Your health coach",
    chipAt: "tr",
  },
  {
    no: "04",
    eyebrow: "LIFESTYLE ANALYSIS",
    titleA: "Dietitian",
    titleAccent: "consultation",
    body: "Your dietitian studies how you actually live from day to day: what you eat and when, your work hours, activity and sleep, and the foods you like and dislike.",
    points: ["Real eating habits, not a calorie guess", "Work, sleep and activity patterns", "Your food preferences and family meals"],
    image: { src: "/assessment/step-4-dietitian.webp", alt: "The patient showing her everyday thali to her dietitian on a video call" },
    chip: "Lifestyle analysis",
    chipAt: "tr",
  },
  {
    no: "05",
    eyebrow: "ALL THREE, TOGETHER",
    titleA: "Root cause",
    titleAccent: "analysis",
    body: "Your doctor, health coach and dietitian sit together with everything they have learned and agree on the factors most likely driving your weight gain. A blood panel cannot explain every cause, so your doctor may ask for more information or tests.",
    points: ["Clinical, medical and lifestyle findings combined", "One shared view of your case, not three opinions", "Explained to you before any plan is made"],
    image: { src: "/assessment/step-5-root-cause.webp", alt: "A doctor, health coach and dietitian reviewing the patient's case together while she joins by video" },
    chip: "Doctor \u00B7 Health coach \u00B7 Dietitian",
    chipAt: "tr",
  },
  {
    no: "06",
    eyebrow: "YOUR PLAN",
    titleA: "6-month care",
    titleAccent: "roadmap",
    body: "Your care team turns the root cause into a 6-month plan, and each expert owns their part of it.",
    points: [
      { lead: "Doctor", text: "prescribes supplements and medicines only where clinically appropriate. These are billed separately, and you choose your pharmacy." },
      { lead: "Health coach", text: "builds your protocol around your medical history and follows up with you regularly." },
      { lead: "Dietitian", text: "creates a personalised diet plan around your routine, likes and dislikes." },
    ],
    image: { src: "/assessment/step-6-care-roadmap.webp", alt: "The patient in her kitchen reading her month-by-month care plan on a tablet" },
    chip: "Your 6-month roadmap",
    chipAt: "tl",
  },
];

/* ---- Testimonials: everyone on the site's results sections (home page
   and campaign page), in the home page order. Results as published there;
   "Transformation journey" where the site gives no figure. Photos and videos
   both fill a 4:5 card. ---- */
export type Person = { name: string; result: string; video?: string; poster?: string; image?: string };

export const results = {
  titleA: "Real people.",
  titleAccent: "Real results.",
  sub: "Every one of these journeys started with the same assessment you are looking at now.",
  note: "*Individual results vary. These examples cannot predict your results. Treatment, including any medication, is decided by your doctor.",
  people: [
    { name: "Pratima, 37", result: "Lost 7 kg in 3 months*", image: "/testimonials/pratima.webp" },
    { name: "Manav, 24", result: "Lost 20 kg in 5 months*", video: "/before-after/manav.mp4", poster: "/before-after/manav-poster.jpg" },
    { name: "Ayushi, 22", result: "Lost 15 kg in 6 months*", video: "/before-after/ayushi.mp4", poster: "/before-after/ayushi-poster.jpg" },
    { name: "Rohit, 39", result: "Lost 9.1 kg in 15 weeks*", image: "/testimonials/rohit.webp" },
    { name: "Ananya, 20", result: "Lost 14 kg in 7 months*", video: "/before-after/ananya.mp4", poster: "/before-after/ananya-poster.jpg" },
    { name: "Neema, 46", result: "Lost 10.8 kg in 10 weeks*", image: "/testimonials/neema.webp" },
    { name: "Atreyee, 28", result: "Lost 12 kg in 2 months*", video: "/before-after/atreyee.mp4", poster: "/before-after/atreyee-poster.jpg" },
    { name: "Shantam, 29", result: "Lost 15.5 kg in 6 months*", image: "/testimonials/shantam.webp" },
    { name: "Kanti, 44", result: "Transformation journey", image: "/testimonials/kanti.webp" },
    { name: "Uday", result: "Transformation journey", video: "/before-after/uday.mp4", poster: "/before-after/uday-poster.jpg" },
    { name: "Aditya", result: "Transformation journey", video: "/before-after/aditya.mp4", poster: "/before-after/aditya-poster.jpg" },
    { name: "Roshni", result: "Transformation journey", video: "/before-after/roshni.mp4", poster: "/before-after/roshni-poster.jpg" },
  ] as Person[],
};

/* ---- Partners ---- */
export const partners = {
  titleA: "Our trusted",
  titleAccent: "partners",
  sub: "Every part of your care is handled by people who specialise in it.",
  /* Logos only; the name is the logo's alt text. */
  list: [
    { name: "Redcliffe Labs", logo: "/lp-assets/logo-redcliffe.png", w: 256, h: 102 },
    { name: "MrMed", logo: "/lp-assets/logo-mrmed-text.png", w: 211, h: 59 },
    { name: "Cult", logo: "/lp-assets/logo-cult.png", w: 614, h: 270 },
  ],
};

/* ---- Final CTA and plan card ---- */
export const finalCta = {
  titleA: "Find the root cause.",
  titleAccent: "Follow your roadmap.",
  sub: "Here is what happens after you book.",
  after: [
    "Our care team calls you to confirm your details and book a home collection slot.",
    "Your sample is collected at home in supported locations, and your report is usually ready within 24 hours.",
    "You meet your doctor, health coach and dietitian, and receive your 6-month care roadmap.",
  ],
  cardEyebrow: "MEDICAL ASSESSMENT PLAN",
  oneTime: "one-time",
  includedTitle: "What's included",
  included: [
    "60+ parameter blood test, collected at home in supported locations",
    "Report to you and your care team, usually within 24 hours",
    "Doctor consultation (DM Endocrinology or MD Internal Medicine)",
    "Health coach review of your medical history",
    "Dietitian consultation on your lifestyle",
    "Root cause analysis and 6-month care roadmap",
  ],
  /* Refund Policy s1: a full refund before any part is provided, booked or
     ordered. (The 10% Results Promise is for the first six-month care plan
     only and excludes assessments, so it is not offered here.) */
  refundTitle: "Full refund if you cancel early",
  refundSub: "Before your test is booked or any part is provided.",
  refundLink: "Refund policy",
  termsLabel: "Terms & conditions",
  billing: "Medicines and supplements, if prescribed, are billed separately.",
};

/* ---- FAQ ---- */
export type Faq = { q: string; a: string; link?: { label: string; href: string } };

export const faqs = {
  eyebrow: "FAQS",
  titleA: "Questions,",
  titleAccent: "answered.",
  sub: "Still unsure about something? Our care team is happy to help before you book.",
  items: [
    {
      q: "What does the \u20B91,699 assessment include?",
      a: "A 60+ parameter metabolic blood test with home sample collection in supported locations, a doctor consultation with a DM Endocrinologist or MD Internal Medicine doctor, a health coach review of your medical history, a dietitian consultation on your lifestyle, a root cause analysis by all three, and your 6-month care roadmap. Your Order Summary lists everything included. Medicines and supplements, if prescribed, are billed separately.",
    },
    {
      q: "Do I need to visit a clinic?",
      a: "No. In supported locations, your blood sample is collected at home by Redcliffe Labs or a partner lab at your pin code. When you book, we confirm the collection area, preparation instructions and available times. Consultations are by phone or video, as your doctor finds appropriate.",
    },
    {
      q: "How soon will I get my report?",
      a: "Your report is usually ready within 24 hours of sample collection. It is shared with you and your care team at the same time.",
    },
    {
      q: "Will I be prescribed GLP-1 medicines?",
      a: "Only if your doctor finds them clinically appropriate for you. No booking guarantees a prescription, a specific medicine or a particular result. If medicines are prescribed, you can choose your pharmacy; a licensed pharmacy dispenses them and bills you separately.",
    },
    {
      q: "What happens after the assessment?",
      a: "Your care team explains your 6-month roadmap. To follow it with them, you can join a three-month or six-month care plan. The assessment is a separate booking: it does not start a plan, and its fee is not adjusted against a later plan. The Six-Month Results Promise applies to your first six-month care plan, not to the assessment.",
      link: { label: "Read the Terms", href: LEGAL.terms },
    },
    {
      q: "Can I cancel or get a refund?",
      a: "Yes. Email support@leanprotocol.in or call +91 96504 91267 with your booking details. You get a full refund if you cancel before we have provided any part of the service, booked it with a provider or ordered anything for you. If your sample has already been tested, you can still use the included doctor review; if you cancel the rest, we explain what we can refund. Approved refunds are initiated within ten business days.",
      link: { label: "Read the Refund Policy", href: LEGAL.refund },
    },
    {
      q: "Who can book the assessment?",
      a: "Adults in India, usually aged 18 to 65. You need to be in India for remote consultations and to share accurate information about your health.",
    },
    {
      q: "What if I get side effects?",
      a: "Any medicine can have side effects, and some people feel nausea or discomfort early on. Your doctor explains what to expect, and your care team can adjust your plan. Messages are not monitored round the clock: in an emergency, call 112 or go to the nearest emergency facility.",
    },
    {
      q: "Is my health information private?",
      a: "We do not sell or rent your personal information. Your lab and care team receive only what they need, and we ask for your consent before collecting your medical history or test results. You can ask us to stop calls about your enquiry at any time.",
      link: { label: "Read the Privacy Policy", href: LEGAL.privacy },
    },
  ] as Faq[],
};

/* ---- Footer ---- */
export const footer = {
  legal: [
    { label: "Terms", href: LEGAL.terms },
    { label: "Privacy policy", href: LEGAL.privacy },
    { label: "Refund policy", href: LEGAL.refund },
  ],
  disclaimer:
    "GLP-1 medicines are prescription-only and are prescribed only when a doctor finds them clinically appropriate. Lean Protocol coordinates your care; registered doctors make clinical decisions independently. We do not operate a pharmacy or an emergency service: in an emergency, call 112. Lean Protocol is not affiliated with Novo Nordisk or Eli Lilly. Content on this page is general information, not medical advice.",
  company:
    "\u00A9 2026 Lean Protocol Private Limited \u00B7 CIN U86201UP2025PTC238980 \u00B7 Plot No. 20, Block H-1/A, Sector 63, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301",
  grievance: "Grievance Officer: Muskan Nagar \u00B7 support@leanprotocol.in \u00B7 +91 96504 91267",
};

/* ---- Lead forms ---- */
export const forms = {
  popupEyebrow: "\u20B91,699 MEDICAL ASSESSMENT",
  popupTitle: "Find your root cause. We'll call you to book.",
  popupSub: "Leave your name and number and our care team will help you book a home collection slot.",
  popupCta: "Get a call back",
  thanksTitle: (first: string) => `Thanks, ${first}!`,
  thanksSub: (phone: string) => `Our care team will call you on ${phone} shortly. Want to book right away?`,
  thanksCta: "Book & pay \u20B91,699",
  modalEyebrow: "STEP 1 OF 2 \u00B7 YOUR DETAILS",
  modalTitle: "Book your \u20B91,699 assessment",
  modalSub: "Where can our care team reach you? You'll pay securely on the next step.",
  modalCta: "Continue to payment",
  /* Privacy Policy s1 and Terms s13: we follow up on the enquiry; they can ask
     us to stop; it is not a sign-up for promotional messages. */
  consent: "We'll call or WhatsApp you about this enquiry. You can ask us to stop at any time, and this does not sign you up for promotional messages. See our",
  privacyLabel: "Privacy Policy",
  /* Terms s1: shown before payment, so booking accepts the Terms. */
  agreeLead: "By booking, you agree to our",
  errName: "Please enter your name.",
  errPhone: "Enter a valid 10-digit mobile number.",
  paidTitle: "Payment received",
  paidSub: (phone: string) => `Thank you. Our care team will call you on ${phone} to confirm your details and book your home collection slot.`,
  paidRef: "Payment reference",
  paidCta: "Done",
};
