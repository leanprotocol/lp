// app/assessment/layout.tsx
// Fonts for /assessment, scoped to this route as on care-plans:
//   Manrope        the flowchart labels (--font-manrope)
//   Instrument Serif  the Google reviews strip shared with care-plans
//                  (--font-instrument-serif, used by .font-serif-accent)
// Inter and Libre Baskerville come from the root layout.

import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const SITE = "https://www.leanprotocol.in";

// Metadata uses "Rs", never a rupee symbol (HANDOVER s7).
export const metadata: Metadata = {
  title: "Rs 1,699 Doctor-Led Medical Assessment | Lean Protocol",
  description:
    "A 60+ parameter blood test at home, a DM Endocrinology or MD Internal Medicine doctor, a health coach and a dietitian, one root cause analysis and your 6-month care roadmap. Rs 1,699.",
  alternates: { canonical: `${SITE}/assessment` },
  // A paid landing page: kept out of search so it does not compete with /care-plans.
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#193231",
};

export default function AssessmentLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${manrope.variable} ${instrumentSerif.variable}`}>{children}</div>;
}
