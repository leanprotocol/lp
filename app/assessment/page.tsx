// app/assessment/page.tsx
// www.leanprotocol.in/assessment - the Rs 1,699 doctor-led medical
// assessment landing page: hero, explainer video, the left-to-right protocol
// flowchart and its six steps, results, partners, booking card, Google
// reviews and FAQs. Built from the design canvas; components and copy live in
// components/assessment and content/assessment.ts.
//
// Leads from both forms go to TeleCRM (/api/assessment/lead); payment is a
// Razorpay order priced on the server (/api/assessment/order, /verify,
// /failed), written to the lead as a coach call payment.

import { AssessmentPage } from "@/components/assessment/assessment-page";

export default function Page() {
  return <AssessmentPage />;
}
