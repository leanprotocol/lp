// components/assessment/assessment-sections.tsx
// The sections of /assessment, top to bottom, as on the design canvas. Copy
// comes from content/assessment.ts; styles from ./assessment.css. Every
// "Book" button calls onBook, which the page turns into: details first (if we
// do not have them yet), then Razorpay.

import Image from "next/image";
import Link from "next/link";
import {
  hero,
  trust,
  video,
  stepsIntro,
  steps,
  results,
  partners,
  finalCta,
  faqs,
  footer,
  forms,
  priceLabel,
  LEGAL,
  type Step,
} from "@/content/assessment";
import { AssessmentFlow } from "./assessment-flow";
import { ResultsRail } from "./results-rail";
import {
  ArrowIcon,
  CheckIcon,
  ClockIcon,
  DocIcon,
  DoctorIcon,
  HomeIcon,
  LabIcon,
  PlusIcon,
  PriceTag,
  ShieldIcon,
  TeamIcon,
} from "./assessment-icons";

type BookProps = { onBook: () => void; busy?: boolean };

function BookButton({ onBook, busy, className, label = hero.cta }: BookProps & { className: string; label?: string }) {
  return (
    <button type="button" className={"ap-btn " + className} onClick={onBook} disabled={busy}>
      {label}
      <ArrowIcon />
    </button>
  );
}

/* The emblem plus the letter-spaced wordmark, as on the design and on
   /talk-to-health-coach. */
function Brand() {
  return (
    <>
      <Image src="/logo-cropped.png" alt="" width={220} height={195} />
      <span>
        LEAN <i>P</i>ROTOCOL
      </span>
    </>
  );
}

/* Terms s1: the Terms and Refund Policy are shown before payment, so booking
   accepts them. Opens in a new tab, so the page and any form stay as they are. */
export function AgreeLine({ className = "" }: { className?: string }) {
  return (
    <p className={"ap-agree " + className}>
      {forms.agreeLead}{" "}
      <Link href={LEGAL.terms} target="_blank" rel="noopener">
        Terms
      </Link>{" "}
      and{" "}
      <Link href={LEGAL.refund} target="_blank" rel="noopener">
        Refund Policy
      </Link>
      .
    </p>
  );
}

/* ---------------- Header ---------------- */
export function AssessmentHeader({ onBook, busy }: BookProps) {
  return (
    <header className="ap-header">
      <div className="ap-wrap ap-header-in">
        <a href="#top" className="ap-brand" aria-label="Lean Protocol, back to top">
          <Brand />
        </a>
        <nav className="ap-nav" aria-label="On this page">
          <a href="#how-it-works">How it works</a>
          <a href="#results">Results</a>
          <a href="#reviews">Reviews</a>
          <a href="#faqs">FAQs</a>
        </nav>
        <button type="button" className="ap-btn ap-btn-sage" onClick={onBook} disabled={busy}>
          Book assessment
        </button>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
export function AssessmentHero({ onBook, busy }: BookProps) {
  return (
    <section id="top" className="ap-hero">
      <div className="ap-wrap ap-hero-in">
        <div className="ap-hero-copy">
          <div className="ap-pill">{hero.pill}</div>
          <h1>
            {hero.titleA} <em>{hero.titleAccent}</em> {hero.titleB}
          </h1>
          <p className="ap-hero-sub">{hero.sub}</p>
          <div className="ap-price-row">
            <span className="ap-price">{priceLabel}</span>
            <span className="ap-price-rule" aria-hidden="true" />
            <span className="ap-price-note">
              <b>{hero.priceTitle}</b>
              <span>{hero.priceNote}</span>
            </span>
          </div>
          <div>
            <BookButton onBook={onBook} busy={busy} className="ap-btn-sage ap-btn-lg" />
          </div>
          <div className="ap-hero-disclaimer">
            <p>{hero.disclaimer}</p>
            <AgreeLine />
          </div>
        </div>

        <div className="ap-hero-art">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.w}
            height={hero.image.h}
            sizes="(max-width: 820px) 100vw, 480px"
            priority
          />
          <div className="ap-chip ap-chip-a">
            <span className="ap-chip-ic">
              <ClockIcon stroke="#193231" strokeWidth={2.2} />
            </span>
            <span>
              <b>{hero.chipA.title}</b>
              <small>{hero.chipA.sub}</small>
            </span>
          </div>
          <div className="ap-chip ap-chip-b">
            <span className="ap-chip-ic">
              <TeamIcon stroke="#C9A84C" />
            </span>
            <span>
              <b>{hero.chipB.title}</b>
              <small>{hero.chipB.sub}</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust strip ---------------- */
const TRUST_ICONS = { clock: ClockIcon, doctor: DoctorIcon, lab: LabIcon, home: HomeIcon } as const;

export function TrustStrip() {
  return (
    <section className="ap-trust" aria-label="Why people book the assessment">
      <div className="ap-wrap ap-trust-in">
        {trust.map((t) => {
          const Icon = TRUST_ICONS[t.icon];
          return (
            <div key={t.label} className="ap-trust-item">
              <Icon size={22} stroke="#C9A84C" />
              <span>{t.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Explainer video ---------------- */
export function ExplainerVideo() {
  return (
    <section id="video" className="ap-video">
      <div className="ap-wrap ap-video-in">
        <div className="ap-head-c">
          <div className="ap-eyebrow">{video.eyebrow}</div>
          <h2>
            {video.titleA} <em>{video.titleAccent}</em>
          </h2>
          <p className="ap-video-sub">{video.sub}</p>
        </div>
        <div className="ap-frame">
          <video src={video.src} poster={video.poster} controls playsInline preload="metadata" aria-label={video.label}>
            {video.fallback}
          </video>
          <span className="ap-eyelet" aria-hidden="true" />
          <PriceTag price={priceLabel} uid="ap-vtag" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Steps ---------------- */
function StepRow({ s, index }: { s: Step; index: number }) {
  return (
    <div className={"ap-step" + (index % 2 ? " ap-step-rev" : "")}>
      <div className="ap-step-art">
        <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 820px) 100vw, 560px" />
        <div className={"ap-step-chip ap-chip-" + s.chipAt}>{s.chip}</div>
      </div>
      <div className="ap-step-copy">
        <div className="ap-step-no">
          <b>{s.no}</b>
          <span>{s.eyebrow}</span>
        </div>
        <h3>
          {s.titleA} <em>{s.titleAccent}</em>
        </h3>
        <p className="ap-step-body">{s.body}</p>
        <ul className="ap-ticks">
          {s.points.map((p) => (
            <li key={typeof p === "string" ? p : p.lead}>
              <CheckIcon />
              {typeof p === "string" ? (
                <span>{p}</span>
              ) : (
                <span>
                  <b>{p.lead}</b> {p.text}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function StepsSection() {
  return (
    <section id="how-it-works" className="ap-steps">
      <div className="ap-wrap ap-steps-in">
        <div className="ap-head-c">
          <div className="ap-eyebrow">{stepsIntro.eyebrow}</div>
          <h2 className="ap-h2">
            {stepsIntro.titleA} <em>{stepsIntro.titleAccent}</em>
          </h2>
        </div>
        <AssessmentFlow />
        {steps.map((s, i) => (
          <StepRow key={s.no} s={s} index={i} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- Results ---------------- */
export function ResultsSection() {
  return (
    <section id="results" className="ap-results">
      <div className="ap-wrap ap-results-in">
        <ResultsRail
          head={
            <>
              <h2 className="ap-h2">
                {results.titleA} <em>{results.titleAccent}</em>
              </h2>
              <p className="ap-results-sub">{results.sub}</p>
            </>
          }
          people={results.people}
        />
        <p className="ap-results-note">{results.note}</p>
      </div>
    </section>
  );
}

/* ---------------- Partners ---------------- */
export function PartnersSection() {
  return (
    <section id="partners" className="ap-partners">
      <div className="ap-wrap ap-partners-in">
        <div className="ap-head-c">
          <h2>
            {partners.titleA} <em>{partners.titleAccent}</em>
          </h2>
          <p className="ap-partners-sub">{partners.sub}</p>
        </div>
        <div className="ap-partner-grid">
          {partners.list.map((p) => (
            <div key={p.name} className="ap-partner">
              <Image src={p.logo} alt={p.name} width={p.w} height={p.h} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final CTA + plan card ---------------- */
export function BookSection({ onBook, busy }: BookProps) {
  return (
    <section id="book" className="ap-book">
      <div className="ap-wrap ap-book-in">
        <div className="ap-book-copy">
          <h2>
            {finalCta.titleA} <em>{finalCta.titleAccent}</em>
          </h2>
          <p className="ap-book-sub">{finalCta.sub}</p>
          <ol className="ap-after">
            {finalCta.after.map((t, i) => (
              <li key={t}>
                <b>{i + 1}</b>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="ap-card">
          <div className="ap-eyebrow">{finalCta.cardEyebrow}</div>
          <div className="ap-card-price">
            <b>{priceLabel}</b>
            <span>{finalCta.oneTime}</span>
          </div>
          <hr />
          <div className="ap-card-label">{finalCta.includedTitle}</div>
          <ul className="ap-ticks">
            {finalCta.included.map((t) => (
              <li key={t}>
                <CheckIcon size={18} stroke="#2D5A4E" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="ap-guarantee">
            <span>
              <ShieldIcon stroke="#C9A84C" />
            </span>
            <span>
              <b>{finalCta.refundTitle}</b>
              <small>
                {finalCta.refundSub}{" "}
                <Link href={LEGAL.refund} target="_blank" rel="noopener">
                  {finalCta.refundLink}
                </Link>
              </small>
            </span>
          </div>
          <BookButton onBook={onBook} busy={busy} className="ap-btn-night ap-btn-lg" />
          <Link href={LEGAL.terms} target="_blank" rel="noopener" className="ap-btn ap-btn-outline">
            <DocIcon />
            {finalCta.termsLabel}
          </Link>
          <p className="ap-card-note">{finalCta.billing}</p>
          <AgreeLine className="ap-card-note" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqSection() {
  return (
    <section id="faqs" className="ap-faq">
      <div className="ap-wrap ap-faq-in">
        <div className="ap-faq-head">
          <div className="ap-eyebrow">{faqs.eyebrow}</div>
          <h2>
            {faqs.titleA} <em>{faqs.titleAccent}</em>
          </h2>
          <p className="ap-faq-sub">{faqs.sub}</p>
        </div>
        <div className="ap-faq-list">
          {faqs.items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <span className="ap-faq-ic" aria-hidden="true">
                  <PlusIcon stroke="#193231" />
                </span>
              </summary>
              <p>
                {f.a}
                {f.link && (
                  <>
                    {" "}
                    <Link href={f.link.href} target="_blank" rel="noopener">
                      {f.link.label}
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function AssessmentFooter() {
  return (
    <footer className="ap-footer">
      <div className="ap-wrap ap-footer-in">
        <div className="ap-footer-top">
          <span className="ap-brand">
            <Brand />
          </span>
          <div className="ap-footer-links">
            {footer.legal.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
            <a href={"mailto:" + LEGAL.email}>{LEGAL.email}</a>
            <a href={LEGAL.phoneHref}>{LEGAL.phone}</a>
          </div>
        </div>
        <p>{footer.disclaimer}</p>
        <p>
          {footer.company}
          <br />
          {footer.grievance}
        </p>
      </div>
    </footer>
  );
}

/* ---------------- Sticky booking bar (phones) ---------------- */
export function StickyBar({ onBook, busy }: BookProps) {
  return (
    <div className="ap-bar">
      <span>
        <b>{priceLabel}</b>
        <small>{hero.priceTitle}</small>
      </span>
      <BookButton onBook={onBook} busy={busy} className="ap-btn-sage" label="Book now" />
    </div>
  );
}
