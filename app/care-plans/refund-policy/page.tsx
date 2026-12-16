// app/care-plans/refund-policy/page.tsx
// Care-plan policy page. Text lives in content/legal/care-plans-refund-policy.ts, taken
// verbatim from the approved Word document of 15 Dec 2026. The GLP-1
// programme's own policy pages (/terms-conditions, /refund-policy,
// /privacy-policy) are unchanged.

import type { Metadata } from "next";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { LegalDocPage } from "@/components/legal/legal-doc";
import { carePlansRefundPolicy } from "@/content/legal/care-plans-refund-policy";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/care-plans/refund-policy" },
  title: "Refund Policy and Six-Month Results Promise for Care Plans | Lean Protocol",
  description: "Cancellations, refunds and the Six-Month Results Promise for Lean Protocol care plans and standalone bookings.",
};

export default function Page() {
  return (
    <section>
      <Header />
      <LegalDocPage doc={carePlansRefundPolicy} />
      <Footer />
    </section>
  );
}
