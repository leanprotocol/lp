"use client";

// components/assessment/lead-forms.tsx
// The two lead forms on /assessment and the payment confirmation:
//   LeadPopup   - the corner pop-up, shown once per visit after 4 seconds.
//                 "Get a call back" sends the lead, then offers to book.
//   DetailsModal - step 1 of booking for anyone we do not have details for.
//                 "Continue to payment" sends the lead, then Razorpay opens.
//   PaidModal   - shown once the payment is verified.
// The page (assessment-page.tsx) owns the state; these only draw it.

import { useEffect, useId, useRef, useState } from "react";
import { forms, priceLabel, LEGAL } from "@/content/assessment";
import { AgreeLine } from "./assessment-sections";
import { CloseIcon, TickIcon, ArrowIcon } from "./assessment-icons";

export type Lead = { name: string; phone: string };

export const formatPhone = (p: string) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;

/* Keeps the 10-digit mobile number from whatever is typed or pasted:
   "+91 98765 43210", "098765 43210" and "9876543210" all give 9876543210.
   No maxLength on the box, so a pasted number with spaces is not cut short. */
function tenDigits(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
  return d.replace(/^0+/, "").slice(0, 10);
}

/* Name + mobile fields with their own validation. onSubmit gets clean values
   and returns an error message to show, or null when it went through. */
function LeadFields({
  tone,
  cta,
  busy,
  initial,
  autoFocus,
  agree,
  onSubmit,
}: {
  tone: "dark" | "light";
  /** The details step before payment also shows the Terms line. */
  agree?: boolean;
  cta: React.ReactNode;
  busy: boolean;
  initial?: Lead | null;
  autoFocus?: boolean;
  onSubmit: (lead: Lead) => Promise<string | null>;
}) {
  const id = useId();
  const [name, setName] = useState(initial?.name ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [errName, setErrName] = useState("");
  const [errPhone, setErrPhone] = useState("");
  const [error, setError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!autoFocus) return;
    const t = window.setTimeout(() => nameRef.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, [autoFocus]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const n = name.trim();
    const en = n.length < 2 ? forms.errName : "";
    const ep = /^[6-9]\d{9}$/.test(phone) ? "" : forms.errPhone;
    setErrName(en);
    setErrPhone(ep);
    setError("");
    if (en || ep) return;
    const msg = await onSubmit({ name: n, phone });
    if (msg) setError(msg);
  }

  return (
    <form className={"ap-form ap-" + tone} onSubmit={submit} noValidate>
      <label className="ap-field" htmlFor={`${id}-name`}>
        Full name
        <input
          ref={nameRef}
          id={`${id}-name`}
          className="ap-input"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={name}
          maxLength={100}
          aria-invalid={!!errName}
          aria-describedby={errName ? `${id}-en` : undefined}
          onChange={(e) => {
            setName(e.target.value);
            setErrName("");
          }}
        />
      </label>
      {errName && (
        <span id={`${id}-en`} role="alert" className="ap-err">
          {errName}
        </span>
      )}
      <label className="ap-field" htmlFor={`${id}-phone`}>
        Mobile number
        <span className="ap-phone">
          <span aria-hidden="true">+91</span>
          <input
            id={`${id}-phone`}
            type="tel"
            name="phone"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10-digit mobile number"
            value={phone}
            aria-invalid={!!errPhone}
            aria-describedby={errPhone ? `${id}-ep` : undefined}
            onChange={(e) => {
              setPhone(tenDigits(e.target.value));
              setErrPhone("");
            }}
          />
        </span>
      </label>
      {errPhone && (
        <span id={`${id}-ep`} role="alert" className="ap-err">
          {errPhone}
        </span>
      )}
      {error && (
        <div role="alert" className="ap-form-error">
          {error}
        </div>
      )}
      <button type="submit" className={"ap-btn " + (tone === "dark" ? "ap-btn-sage" : "ap-btn-night")} disabled={busy}>
        {busy ? "Please wait\u2026" : cta}
      </button>
      <p className="ap-consent">
        {forms.consent}{" "}
        <a href={LEGAL.privacy} target="_blank" rel="noopener">
          {forms.privacyLabel}
        </a>
        .
      </p>
      {agree && <AgreeLine className="ap-consent" />}
    </form>
  );
}

/* ---------------- Corner pop-up ---------------- */
export function LeadPopup({
  lead,
  thanks,
  busy,
  onSubmit,
  onBook,
  onClose,
}: {
  lead: Lead | null;
  thanks: boolean;
  busy: boolean;
  onSubmit: (lead: Lead) => Promise<string | null>;
  onBook: () => void;
  onClose: () => void;
}) {
  const id = useId();
  return (
    <div className="ap-pop" role="dialog" aria-labelledby={`${id}-t`}>
      <button type="button" className="ap-x" aria-label="Close" onClick={onClose}>
        <CloseIcon />
      </button>
      {thanks && lead ? (
        <>
          <div className="ap-done-ic" aria-hidden="true">
            <TickIcon stroke="#193231" />
          </div>
          <h2 id={`${id}-t`} style={{ marginTop: 12 }}>
            {forms.thanksTitle(lead.name.split(" ")[0])}
          </h2>
          <p className="ap-pop-sub">{forms.thanksSub(formatPhone(lead.phone))}</p>
          <button type="button" className="ap-btn ap-btn-sage" style={{ marginTop: 14 }} onClick={onBook} disabled={busy}>
            {forms.thanksCta}
            <ArrowIcon />
          </button>
          <AgreeLine className="ap-consent" />
        </>
      ) : (
        <>
          <div className="ap-pop-eyebrow">{forms.popupEyebrow}</div>
          <h2 id={`${id}-t`}>{forms.popupTitle}</h2>
          <p className="ap-pop-sub">{forms.popupSub}</p>
          <LeadFields tone="dark" cta={forms.popupCta} busy={busy} onSubmit={onSubmit} />
        </>
      )}
    </div>
  );
}

/* Shared shell for the two centred dialogs: scrim, Escape, scroll lock. */
function Dialog({ labelId, onClose, children }: { labelId: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return (
    <div className="ap-overlay">
      <div className="ap-scrim" aria-hidden="true" onClick={onClose} />
      <div className="ap-modal" role="dialog" aria-modal="true" aria-labelledby={labelId}>
        <button type="button" className="ap-x" aria-label="Close" onClick={onClose}>
          <CloseIcon />
        </button>
        {children}
      </div>
    </div>
  );
}

/* ---------------- Step 1: details before payment ---------------- */
export function DetailsModal({
  initial,
  busy,
  onSubmit,
  onClose,
}: {
  initial: Lead | null;
  busy: boolean;
  onSubmit: (lead: Lead) => Promise<string | null>;
  onClose: () => void;
}) {
  const id = useId();
  return (
    <Dialog labelId={`${id}-t`} onClose={onClose}>
      <div className="ap-eyebrow">{forms.modalEyebrow}</div>
      <h2 id={`${id}-t`}>{forms.modalTitle}</h2>
      <p className="ap-modal-sub">{forms.modalSub}</p>
      <LeadFields
        tone="light"
        cta={
          <>
            {forms.modalCta}
            <ArrowIcon />
          </>
        }
        busy={busy}
        initial={initial}
        autoFocus
        agree
        onSubmit={onSubmit}
      />
    </Dialog>
  );
}

/* ---------------- Payment received ---------------- */
export function PaidModal({ lead, paymentId, onClose }: { lead: Lead; paymentId: string; onClose: () => void }) {
  const id = useId();
  return (
    <Dialog labelId={`${id}-t`} onClose={onClose}>
      <div className="ap-done-ic" aria-hidden="true">
        <TickIcon stroke="#193231" />
      </div>
      <h2 id={`${id}-t`} style={{ marginTop: 14 }}>
        {forms.paidTitle}
      </h2>
      <p className="ap-modal-sub">{forms.paidSub(formatPhone(lead.phone))}</p>
      <div className="ap-receipt">
        <div>
          <span>Medical assessment</span>
          <b>{priceLabel}</b>
        </div>
        <div>
          <span>{forms.paidRef}</span>
          <b>{paymentId}</b>
        </div>
      </div>
      <button type="button" className="ap-btn ap-btn-night" style={{ marginTop: 18 }} onClick={onClose}>
        {forms.paidCta}
      </button>
    </Dialog>
  );
}
