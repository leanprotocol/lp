// app/care-plans/privacy-policy/page.tsx
// Care-plan policy page. Text lives in content/legal/care-plans-privacy-policy.ts, taken
// verbatim from the approved Word document of 15 Dec 2026. The GLP-1
// programme's own policy pages (/terms-conditions, /refund-policy,
// /privacy-policy) are unchanged.

import type { Metadata } from "next";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { LegalDocPage } from "@/components/legal/legal-doc";
import { carePlansPrivacyPolicy } from "@/content/legal/care-plans-privacy-policy";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/care-plans/privacy-policy" },
  title: "Privacy Policy for Care Plans | Lean Protocol",
  description: "How Lean Protocol collects, uses and protects personal information for care plans, assessments and consultations.",
};

export default function Page() {
  return (
    <section>
      <Header />
      <LegalDocPage doc={carePlansPrivacyPolicy} />
      <Footer />
    </section>
  );
}
