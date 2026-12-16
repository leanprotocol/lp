// app/care-plans/terms/page.tsx
// Care-plan policy page. Text lives in content/legal/care-plans-terms.ts, taken
// verbatim from the approved Word document of 15 Dec 2026. The GLP-1
// programme's own policy pages (/terms-conditions, /refund-policy,
// /privacy-policy) are unchanged.

import type { Metadata } from "next";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { LegalDocPage } from "@/components/legal/legal-doc";
import { carePlansTerms } from "@/content/legal/care-plans-terms";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/care-plans/terms" },
  title: "Terms and Conditions for Care Plans | Lean Protocol",
  description: "Terms for the Lean Protocol 3-month and 6-month medical weight loss care plans, the assessment, doctor consultation and health coach call bookings.",
};

export default function Page() {
  return (
    <section>
      <Header />
      <LegalDocPage doc={carePlansTerms} />
      <Footer />
    </section>
  );
}
