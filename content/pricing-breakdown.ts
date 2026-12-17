/**
 * What the homepage pricing cards list, and the retail comparison figures.
 *
 * Changed 16 Dec 2026: the homepage shows the medical assessment package and
 * the two care plans (Lean Start 3 months, Lean Pro 6 months) instead of the
 * GLP-1 plans. The care-plan figures were supplied by Abhinav on 16 Dec 2026.
 *
 * WHY THIS IS NOT A VIOLATION OF home-v2.ts RULE 1 ("no prices")
 * -------------------------------------------------------------
 * Nothing in this file is a price Lean Protocol charges. These are what the
 * same services cost when a person sources them separately - a consultation
 * fee, a lab's list price. They exist only to be compared against.
 *
 * The price we charge comes from the SubscriptionPlan table (the CARE_PLAN
 * rows, the same rows /care-plans sells) via /api/plans. The care-plan cards
 * do not show it (16 Dec 2026); the saving badge is computed from it and the
 * struck total here. The assessment card shows its live price.
 *
 * RULES
 * 1. Numbers only. No currency symbols - the component formats them.
 * 2. Pure ASCII. Use \u escapes for symbols.
 * 3. Every figure here is a public claim about third-party retail pricing.
 *    Keep them current and be able to substantiate each one.
 * 4. Keyed by care key ("start", "pro"; see careKeyOf in content/care-plans.ts),
 *    matching content/home-v2.ts pricing.presentation. A plan with no entry
 *    here falls back to a card with no breakdown.
 */

export type BreakdownLine = {
  /** Shown on the left. Keep it short enough for one line on mobile. */
  label: string
  /** Retail cost of ONE of these, in rupees. */
  unit: number
  /** How many the plan includes. Line total is unit * qty. */
  qty: number
  /**
   * Overrides the "3 x \u20B91,500" annotation with free text, for lines where
   * a count is not the point - "Unlimited", "6 months". The line total is
   * still unit * qty, so set unit to the total and qty to 1.
   */
  qtyLabel?: string
  /** Optional clarifier. Rendered muted and italic, after the label. */
  detail?: string
}

export type PlanBreakdown = {
  lines: BreakdownLine[]
  /**
   * Expected sum of unit * qty. The component warns in dev if the lines
   * disagree, so a mistyped figure is caught rather than quietly changing
   * the struck total.
   */
  expectedTotal: number
}

export const pricingBreakdown: Record<string, PlanBreakdown> = {
  /* Care Plan for 3 Months */
  start: {
    lines: [
      { label: "Comprehensive blood test", unit: 2700, qty: 1 },
      { label: "Doctor consultations", unit: 1500, qty: 3 },
      { label: "Dietitian consultations", unit: 1500, qty: 6 },
      { label: "Smart scale", unit: 1500, qty: 1, detail: "yours to keep" },
      { label: "Cult Pass Home", unit: 3000, qty: 1, qtyLabel: "3 months" },
      { label: "Health coach", unit: 4000, qty: 1 },
    ],
    expectedTotal: 24700,
  },

  /* Care Plan for 6 Months */
  pro: {
    lines: [
      { label: "Comprehensive blood tests", unit: 2700, qty: 2 },
      { label: "Doctor consultations", unit: 1250, qty: 8 },
      { label: "Dietitian support", unit: 14000, qty: 1, qtyLabel: "Unlimited" },
      { label: "Smart scale", unit: 1500, qty: 1, detail: "yours to keep" },
      { label: "Cult Pass Home", unit: 6000, qty: 1, qtyLabel: "6 months" },
      { label: "Dedicated health coach", unit: 8000, qty: 1 },
    ],
    expectedTotal: 44900,
  },
}

/* The medical assessment package card lists its contents without retail
   figures; its price is the live Weight Loss Assessment row. */
export const assessmentIncludes: string[] = [
  "1 blood test",
  "1 doctor consultation",
  "1 health coach call",
]

/* Under the package's title. True per the /care-plans terms: a care plan is
   bought after the blood test and doctor consultation. */
export const assessmentBlurb =
  "Every care plan starts here. Get tested, see a doctor and talk to a health coach before you choose a plan."

export const breakdownCopy = {
  includedHeading: "Everything included",
  assessHeading: "Includes",
  totalLabel: "Self-sourced total",
  youPay: "You pay",
  /* Care-plan cards show this instead of the price. */
  teaser: "Want to know our unbelievable pricing?",
  savePrefix: "Save",
  /* Lean Pro only. Keep the condition next to the claim (CONTENT-MAP.md
     section 6) and in step with content/legal/care-plans-refund-policy.ts,
     the care-plan Refund Policy and Six-Month Results Promise. */
  guarantee: "10% weight loss money-back guarantee",
  guaranteeNote: "On your first six-month plan.",
  guaranteeLink: { label: "T&C apply", href: "/care-plans/refund-policy" },
  cta: "Know more",
}
