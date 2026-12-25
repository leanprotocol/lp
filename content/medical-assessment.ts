/* Copy, prices and timing for /medical-assessment (questions -> BMI ->
   sign-up -> journey map -> offer -> booked).

   The price is read by the client AND by both payment routes
   (app/api/medical-assessment/order and /verify), so the amount shown and the
   amount charged cannot drift apart. Change it here only.

   Pure ASCII: symbols are \u escapes (see ARCHITECTURE.md section 12). */

/* What the buyer pays today, in rupees. Raised from 1,399 to 1,699 on
   25 Dec 2026, when the dietitian consultation was added to the pack. */
export const OFFER_AMOUNT_INR = 1699;

/* Order amounts /verify accepts. The old price stays for orders opened just
   before the change, whose 4-minute offer may be paid after it. Safe to drop
   1399 after a few days. */
export const ACCEPTED_ORDER_AMOUNTS_INR: readonly number[] = [OFFER_AMOUNT_INR, 1399];

/* Written to TeleCRM's assessment_plan with the payment, so the team can tell
   a Starter Pack from an /assessment payment ("Medical Assessment (Rs 1,699)",
   content/assessment.ts). */
export const OFFER_PLAN_LABEL = "Starter Pack (Rs 1,699)";

/* The services in the pack at their standard prices. The struck-through
   total (MRP) is their sum. Keep these accurate: a struck price that was never
   the real price is misleading under consumer law. Set on 15 Dec 2026; on
   25 Dec 2026 the dietitian consultation (standard price 800) joined the
   doctor consultation (800) on one line, 1,600. Note the forms funnel shows
   this coach call at an MRP of 999 (content/users-next.ts). */
export const PACK = [
  { key: "blood", title: "Advanced blood test at home", body: "75+ parameters blood test", price: 1299 },
  {
    key: "consult",
    title: "Doctor & dietitian consultation",
    body: "Consultation for obesity management and diet",
    price: 1600,
  },
  {
    key: "coach",
    title: "Senior health coach call",
    body: "Obesity counseling",
    price: 600,
  },
] as const;

/* The tests in the home blood test (75+ parameters in all), as approved with
   Redcliffe Labs. Listed in the "i" pop-up beside "75+ parameters" on the offer
   page; `about` is a plain-language line under each name. Do not add the lab's
   own price here: this list is shown to customers. */
export const BLOOD_TESTS: { name: string; about: string }[] = [
  { name: "HbA1c", about: "Average blood sugar over the last 3 months" },
  { name: "Fasting Blood Sugar", about: "Blood sugar after an overnight fast" },
  { name: "LFT", about: "Liver function test" },
  { name: "KFT", about: "Kidney function test" },
  { name: "Lipid Profile", about: "Cholesterol and triglycerides" },
  { name: "Lipase", about: "Pancreas health" },
  { name: "Amylase", about: "Pancreas health" },
  { name: "Hs-CRP", about: "Inflammation and heart health marker" },
  { name: "Vitamin profile - Vit B and D", about: "Vitamin B and vitamin D levels" },
  { name: "Complete Hemogram", about: "Complete blood count" },
  { name: "Free thyroid profile", about: "Thyroid hormone levels" },
  { name: "ESR", about: "Inflammation marker" },
];

export const PACK_TOTAL_INR = PACK.reduce((n, p) => n + p.price, 0); // 3499
export const OFFER_DISCOUNT_INR = PACK_TOTAL_INR - OFFER_AMOUNT_INR; // 1800

/* Shown on the offer card. 1800 / 3499 is 51.44%, so "51% OFF" slightly
   understates the saving and is the safe figure to display. Update it whenever
   these prices change. */
export const OFFER_PCT_LABEL = "51% OFF";

/* How long the offer holds, in seconds. The countdown starts the first time
   the offer screen opens on this device and survives a refresh, so it is a
   real limit, not a timer that restarts (a fake countdown is a dark pattern
   under the Consumer Protection guidelines). */
export const OFFER_SECONDS = 240;

/* Written into the Razorpay order notes by /order and checked by /verify, so
   a payment for another product cannot pass as this one. */
export const OFFER_ORDER_SOURCE = "medical-assessment-new-year";

/* Lead source sent to /api/users/lead, so TeleCRM can tell this funnel apart. */
export const LEAD_SOURCE = "medical-assessment";

export const SUPPORT_PHONE = "+91 96504 01267";

export const APP_URL = "https://play.google.com/store/apps/details?id=in.leanprotocol.patient";

export const TERMS: { title: string; body: string }[] = [
  {
    title: "Offer price",
    body: "\u20B91,699 for the Starter Pack, inclusive of taxes. The total value of \u20B93,499 is the sum of the standard prices of the services included.",
  },
  {
    title: "Time limit",
    body: "The \u20B91,699 price is held for 4 minutes from when this page opens. After that, this offer ends.",
  },
  { title: "Who can use it", body: "Once per person, on your first Lean Protocol order. It cannot be combined with other offers." },
  {
    title: "What is included",
    body: "One home blood sample collection and test by Redcliffe Labs, a doctor consultation on your report, a dietitian consultation, and a 20-minute call with a senior health coach. Medicines are not included.",
  },
  {
    title: "Booking",
    body: "Our team calls you to schedule your sample collection. Your doctor consultation is booked once your report is ready, and your dietitian consultation and health coach call at times that suit you.",
  },
  {
    title: "Refunds",
    body: "Cancel before your sample is collected for a full refund. After the sample is collected, the pack cannot be refunded.",
  },
  {
    title: "Your data",
    body: "Your name, phone number, address, age and sex are shared with Redcliffe Labs to collect your sample. Your report is seen only by your doctor, dietitian and care team. Payments are handled by Razorpay; we never see or store your card or UPI details.",
  },
];

export const AFTER = {
  bookedBody: "Our team will call you shortly to book your home blood test. Please keep your phone with you.",
  laterBody: "We will message you on WhatsApp within 24 hours.",
  paymentRef: "Payment reference",
  /* Shown if Razorpay took the money but our confirmation call failed. The
     buyer must not be pushed into paying twice. */
  verifyFailed:
    "Your payment went through, but we could not confirm it on our side. Do not pay again. Our team will contact you, or call +91 96504 01267 with the reference below.",
  noPhone: "We could not find your number on this device. Please call +91 96504 01267 and we will book your test.",
};

export const NEXT_STEPS = [
  { title: "We call you", body: "To book your home blood test at a time that suits you." },
  { title: "Sample at home", body: "Redcliffe Labs collects your blood sample." },
  { title: "Doctor & dietitian consultation", body: "Your doctor takes you through your report and plan, and your dietitian plans your diet with you." },
];

/* ---------- journey screen (first screen after the form) ----------
   Copy from the "Lean Protocol journey" design draft. The first step's line
   is the visitor's own answer to "How much are you planning to lose?", so it
   is filled in on the page; it cannot be changed there. The Results Promise
   text follows content/legal/money-back-guarantee.ts: keep the two in step. */
export const JOURNEY = {
  goalLabel: "Weight goal set",
  goalFallback: "Set from your answers",
  steps: [
    {
      key: "test", label: "Metabolic test", desc: "At-home blood collection",
      more: "Our lab partner collects a blood sample at your home. Your doctor uses the results to review your blood sugar, hormones and other markers of metabolic health.",
    },
    {
      key: "doctor", label: "Doctor consultation", desc: "Discuss your results",
      more: "In a one-to-one consultation, discuss your health history and goals. Your doctor will explain your options and answer your questions.",
    },
    {
      key: "plan", label: "Personalised plan", desc: "Meals and workouts",
      more: "Choose a plan with your care team. Your dietitian helps you work with the foods you enjoy, and your coach helps you plan activities around your day.",
    },
    {
      key: "support", label: "6 months of support", desc: "Weekly check-ins",
      more: "Share how your week went and what got in the way. Your care team can adjust your plan as you go and help you maintain your progress.",
    },
  ],
  cta: "Get my plan",
  promiseLine: "Results Promise on eligible plans",
  team: {
    title: "Talk to our team",
    body: "Have a question about your test, the programme or pricing? Reach Lean Protocol directly.",
    whatsapp: "https://wa.me/919650491267",
    phone: "+91 96504 91267",
    tel: "+919650491267",
    email: "support@leanprotocol.in",
  },
  promise: {
    title: "Six-month Results Promise",
    body: [
      "Eligible first-time members of a qualifying six-month Super Lean programme can claim a refund of the programme fee if they lose less than 10% of their starting weight.",
      "A starting BMI of at least 30, clinical approval and all tracking, consultation and adherence requirements apply. Claims must be emailed within 15 days of completing the six months.",
      "Medicines and separate third-party charges are excluded. Individual results vary.",
    ],
    link: "/refund-policy",
    linkLabel: "Read the full refund policy",
  },
};
