import type { Metadata } from "next";

/* Privacy Policy for /medical-assessment: the enquiry form and the New Year
   Starter Pack bought after it (home blood test by Redcliffe Labs, doctor and
   dietitian consultation). Linked from the sign-up consent and from the offer
   terms sheet.

   CONFIRM WITH LEGAL BEFORE LAUNCH: the effective date and the grievance
   contact below.

   Pure ASCII: symbols are \u escapes (see ARCHITECTURE.md section 12). */

export const metadata: Metadata = {
  title: "Privacy Policy | Lean Protocol",
  robots: { index: false, follow: false },
};

const EFFECTIVE = "1 January 2027";

type Bullet = { t: string; b?: string };
const POLICY: { head: string; paras: string[]; bullets: Bullet[]; after: string[] }[] = [
  {
    head: "1. Scope",
    paras: ["This Privacy Policy applies to personal information collected through Lean Protocol\u2019s enquiry landing page, questionnaire and connected form (\u201CForm\u201D), and through the Starter Pack you can buy after the Form: a home blood test, a doctor consultation and a dietitian consultation (\u201CStarter Pack\u201D).", "If you later join a Lean Protocol programme, additional privacy notices and clinical consents may apply."],
    bullets: [],
    after: [],
  },
  {
    head: "2. Information We Collect",
    paras: ["Depending on what you use, we may collect:"],
    bullets: [{ t: "Your name, telephone number, email address and city;" }, { t: "Your general weight-management goals, preferred start time, height, weight and selected health conditions;" }, { t: "Your form responses and communication history;" }, { t: "If you buy the Starter Pack: your address, age, sex and preferred time for home sample collection;" }, { t: "Payment status, amount and transaction reference from our payment processor. We do not receive or store your card, UPI or bank details;" }, { t: "Your blood test report, and notes and advice from your doctor and dietitian consultations; and" }, { t: "Basic technical, campaign-source and submission information." }],
    after: ["Please provide only the information requested."],
  },
  {
    head: "3. How We Use Your Information",
    paras: ["We may use the information to:"],
    bullets: [{ t: "Respond to your enquiry and contact you at your preferred time;" }, { t: "Process your Starter Pack payment, invoice and any refund;" }, { t: "Book your home sample collection with our diagnostics partner;" }, { t: "Share your report with your doctor and dietitian, and hold your consultations;" }, { t: "Maintain enquiry, consent, payment and care records;" }, { t: "Prevent fraud, misuse or security incidents;" }, { t: "Comply with applicable law; and" }, { t: "Analyse aggregated or de-identified service trends." }],
    after: ["We do not make a diagnosis, prescription or treatment decision from Form responses alone."],
  },
  {
    head: "4. Health-Related Information",
    paras: ["Your weight, health-condition answers, blood test report and consultation notes are health-related information. We use them only to provide and follow up on your care, and only the people involved in it (your doctor, your dietitian and the care team supporting them) can see them.", "You consent to this when you buy the Starter Pack. You can withdraw consent at any time; this stops further processing but does not affect what was done before."],
    bullets: [],
    after: [],
  },
  {
    head: "5. Contact and Marketing Consent",
    paras: ["Submitting the Form authorises Lean Protocol to contact you about your enquiry by telephone, WhatsApp, SMS or email. If you buy the Starter Pack, we will also contact you to schedule your sample collection and consultations.", "Promotional messages, educational updates or offers are sent only where you give separate optional consent. You may withdraw marketing consent at any time without affecting your enquiry or your Starter Pack."],
    bullets: [],
    after: [],
  },
  {
    head: "6. Sharing of Information",
    paras: ["We do not sell or rent your personal information. Information may be shared only as reasonably necessary with:"],
    bullets: [{ t: "Authorised Lean Protocol personnel;" }, { b: "Redcliffe Labs", t: ", our diagnostics partner, which receives your name, telephone number, address, age and sex to collect your sample, and returns your report to us and to you;" }, { b: "Razorpay", t: ", our payment processor, which handles your payment under its own privacy policy;" }, { t: "The doctors and dietitians on our panel who hold your consultations;" }, { t: "Vendors supporting form hosting, customer management, communications, analytics or security; and" }, { t: "Government, regulatory or legal authorities where required by law." }],
    after: ["Some technology providers may process information outside India, subject to applicable legal and contractual safeguards."],
  },
  {
    head: "7. Advertising and Technology Platforms",
    paras: ["If Meta, Google or another platform hosts or delivers the Form, that platform may separately process information under its own privacy policy.", "Lean Protocol does not use your answers to target you based on a medical condition, and never shares your blood test report, consultation notes or payment details with advertising platforms. The pages may use limited cookies or similar technologies for security, functionality, analytics and campaign attribution."],
    bullets: [],
    after: [],
  },
  {
    head: "8. Retention and Security",
    paras: ["We keep enquiry information only as long as reasonably necessary to respond, follow up, meet legal obligations or protect lawful claims.", "Blood test reports, consultation records and payment records are kept for the periods required by medical-record, tax and other applicable laws.", "We use reasonable administrative and technical safeguards. However, no online transmission or storage system can be guaranteed completely secure."],
    bullets: [],
    after: [],
  },
  {
    head: "9. Your Rights",
    paras: ["Subject to applicable law, you may request:"],
    bullets: [{ t: "Access to your personal information;" }, { t: "Correction of inaccurate information;" }, { t: "Deletion of information that is no longer required;" }, { t: "Withdrawal of consent; or" }, { t: "Discontinuation of promotional communications." }],
    after: ["We may verify your identity before processing a request. Certain information may be retained where required by law or legitimate record-keeping obligations."],
  },
  {
    head: "10. Users Below 18",
    paras: ["The Form and the Starter Pack are intended only for adults. We do not knowingly collect information from individuals below 18 years of age."],
    bullets: [],
    after: [],
  },
  {
    head: "11. Updates",
    paras: ["We may update this Privacy Policy prospectively. The latest effective date will be displayed at the beginning of the Policy."],
    bullets: [],
    after: [],
  },
];

export default function MedicalAssessmentPrivacy() {
  return (
    <div className="rv">
      <div className="rv-bg" aria-hidden="true" />
      <div className="rv-top">
        <a href="/medical-assessment" aria-label="Lean Protocol">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="rv-logo" src="/logo-cropped.png" alt="Lean Protocol" />
        </a>
        <span className="rv-chip rv-chip-w">PRIVACY</span>
      </div>
      <div className="rv-screen">
        <div className="rv-step" style={{ paddingBottom: 36 }}>
          <div className="rv-eye" style={{ marginTop: 6 }}>Enquiry form and Starter Pack</div>
          <h1 className="rv-h" style={{ marginTop: 6, fontSize: 32 }}>Privacy Policy</h1>
          <p className="rv-p" style={{ fontSize: 13 }}>Effective {EFFECTIVE}</p>
          {POLICY.map((s) => (
            <section key={s.head} style={{ marginTop: 22 }}>
              <h2 style={{ margin: "0 0 8px", fontWeight: 800, fontSize: 16.5, letterSpacing: "-.01em", color: "#193231" }}>{s.head}</h2>
              {s.paras.map((p) => (
                <p key={p} style={{ margin: "0 0 8px", fontSize: 13.5, lineHeight: 1.6, color: "rgba(28,43,34,.75)" }}>{p}</p>
              ))}
              {s.bullets.length > 0 && (
                <ul style={{ margin: "0 0 8px", paddingLeft: 18, display: "grid", gap: 5 }}>
                  {s.bullets.map((x) => (
                    <li key={x.t} style={{ fontSize: 13.5, lineHeight: 1.55, color: "rgba(28,43,34,.75)" }}>
                      {x.b && <b style={{ color: "#193231" }}>{x.b}</b>}
                      {x.t}
                    </li>
                  ))}
                </ul>
              )}
              {s.after.map((p) => (
                <p key={p} style={{ margin: "0 0 8px", fontSize: 13.5, lineHeight: 1.6, color: "rgba(28,43,34,.75)" }}>{p}</p>
              ))}
            </section>
          ))}
          <section style={{ marginTop: 22 }}>
            <h2 style={{ margin: "0 0 8px", fontWeight: 800, fontSize: 16.5, color: "#193231" }}>Contact</h2>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: "rgba(28,43,34,.75)" }}>
              For any privacy question or request, call or WhatsApp +91 96504 01267.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
