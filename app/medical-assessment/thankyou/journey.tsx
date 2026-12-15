"use client";

/* The journey screen: the first screen after the sign-up form, before the
   offer. Mobile layout only; on a desktop it sits in the same phone-width
   frame as the offer page.

   Ported from the "Lean Protocol journey" design draft
   (lean-protocol-journey.game-overr.chatgpt.site), with two changes asked
   for: the weight goal comes from the form answers and cannot be edited
   here, and the draft's desktop layout is not used.

   Copy lives in content/medical-assessment.ts (JOURNEY). Styles are the
   .rv-j rules in ../medical-assessment.css.
   Pure ASCII: symbols are \u escapes (see ARCHITECTURE.md section 12). */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { JOURNEY } from "../../../content/medical-assessment";
import { WhatsappIcon } from "../../../components/whatsapp-icon";

const EN_DASH = "\u2013";
const RSQ = "\u2019";

type Pop = "team" | "promise" | null;

/* "5-10 kg" -> "Lose 5-10 kg" with a proper en dash; "10 kg or more" ->
   "Lose 10 kg or more". */
function goalLine(goal?: string) {
  const g = (goal || "").trim();
  if (!g) return JOURNEY.goalFallback;
  return `Lose ${g.replace(/^(\d+)\s*-\s*(\d+)/, `$1${EN_DASH}$2`)}`;
}

/* ---------- icons (24x24 strokes, drawn with the shared .rv-ic style) ---------- */
function Ic({ size = 20, sw = 1.8, children }: { size?: number; sw?: number; children: ReactNode }) {
  return (
    <svg className="rv-ic" width={size} height={size} viewBox="0 0 24 24" strokeWidth={sw} aria-hidden="true">
      {children}
    </svg>
  );
}

const STEP_ICONS: Record<string, ReactNode> = {
  goal: (
    <>
      <path d="M12 13V2l8 4-8 4" />
      <path d="M20.56 10.22a9 9 0 1 1-12.55-5.29" />
      <path d="M8 10a5 5 0 1 0 8.9 2.02" />
    </>
  ),
  test: (
    <g transform="rotate(35 12 12)">
      <path d="M9 11.5h6v4a3 3 0 0 1-6 0z" fill="currentColor" stroke="none" opacity=".35" />
      <path d="M7.5 2.5h9M9 2.5v13a3 3 0 0 0 6 0v-13M9 11.5h6" />
    </g>
  ),
  doctor: (
    <>
      <path d="M11 2v2M5 2v2" />
      <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
      <path d="M8 15a6 6 0 0 0 12 0v-3" />
      <circle cx="20" cy="10" r="2" />
    </>
  ),
  plan: (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M9 12.5l1.5 1.5 3-3M9 17.5h6" />
    </>
  ),
  support: (
    <>
      <path d="M5 21V4" />
      <path d="M5 4.5c2.6-1.6 5-1.6 7 0s4.4 1.6 7 0v9c-2.6 1.6-5 1.6-7 0s-4.4-1.6-7 0" />
    </>
  ),
};

const CHEVRON = <path d="M6 9l6 6 6-6" />;
const CHECK = <path d="M20 6L9 17l-5-5" />;
const CLOSE = <path d="M18 6L6 18M6 6l12 12" />;
const HEADSET = (
  <>
    <path d="M3 13v-1a9 9 0 0 1 18 0v1" />
    <path d="M3 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM21 13h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z" />
    <path d="M21 18v.5a3.5 3.5 0 0 1-3.5 3.5H13" />
  </>
);
const SHIELD = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M9 12l2 2 4-4" />
  </>
);
const INFO = (
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 16.5v-5M12 7.8h.01" />
  </>
);

export function JourneyScreen({ name, goal, onNext }: { name: string; goal?: string; onNext: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const [pop, setPop] = useState<Pop>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  /* A pop-up takes focus when it opens, gives it back to the button that
     opened it, and closes on Escape. */
  useEffect(() => {
    if (!pop) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPop(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pop]);

  const show = (p: Pop) => (e: React.MouseEvent<HTMLButtonElement>) => {
    opener.current = e.currentTarget;
    setPop(p);
  };
  const hide = () => {
    setPop(null);
    opener.current?.focus();
  };

  const long = name.length > 10;

  return (
    <>
      <div className="rv-j" aria-hidden={pop ? true : undefined}>
        <div className="rv-j-scene">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="rv-j-photo" src="/journey/trail.webp" alt="" />
          <div className="rv-j-top">
            <span className="rv-j-spacer" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rv-j-logo" src="/logo-cropped.png" alt="Lean Protocol" />
            <button type="button" className="rv-j-round" onClick={show("team")} aria-label="Talk to our team">
              <Ic size={21} sw={1.8}>{HEADSET}</Ic>
            </button>
          </div>
          <h1 className={`rv-j-title${long ? " long" : ""}`}>
            {name}, here{RSQ}s your
            <em>weight loss journey</em>
          </h1>
        </div>

        <div className="rv-j-sheet">
          <p className="rv-sr">Your progress: step 2 of 5</p>
          <ol className="rv-j-steps">
            <li className="rv-j-step done">
              <div className="rv-j-row">
                <span className="rv-j-dot">
                  <Ic size={19}>{STEP_ICONS.goal}</Ic>
                  <span className="rv-j-badge"><Ic size={10} sw={3.4}>{CHECK}</Ic></span>
                </span>
                <span className="rv-j-txt">
                  <span className="rv-j-label">{JOURNEY.goalLabel}</span>
                  <span className="rv-j-desc">{goalLine(goal)}</span>
                </span>
              </div>
            </li>

            {JOURNEY.steps.map((s, i) => {
              const now = i === 0;
              const isOpen = open === s.key;
              return (
                <li key={s.key} className={`rv-j-step${now ? " now" : ""}`} aria-current={now ? "step" : undefined}>
                  <button
                    type="button"
                    className="rv-j-row"
                    aria-expanded={isOpen}
                    aria-controls={`rv-j-more-${s.key}`}
                    onClick={() => setOpen(isOpen ? null : s.key)}
                  >
                    <span className="rv-j-dot"><Ic size={19}>{STEP_ICONS[s.key]}</Ic></span>
                    <span className="rv-j-txt">
                      <span className="rv-j-label">
                        {s.label}
                        {now && <span className="rv-j-here">You{RSQ}re here</span>}
                      </span>
                      <span className="rv-j-desc">{s.desc}</span>
                    </span>
                    <span className="rv-j-chev"><Ic size={20} sw={2}>{CHEVRON}</Ic></span>
                  </button>
                  {isOpen && <p className="rv-j-more" id={`rv-j-more-${s.key}`}>{s.more}</p>}
                </li>
              );
            })}
          </ol>

          <div className="rv-j-foot">
            <button type="button" className="rv-j-cta" onClick={onNext}>{JOURNEY.cta}</button>
            <button type="button" className="rv-j-promise" onClick={show("promise")}>
              <Ic size={16} sw={1.9}>{SHIELD}</Ic>
              {JOURNEY.promiseLine}
              <Ic size={15} sw={1.9}>{INFO}</Ic>
            </button>
          </div>
        </div>
      </div>

      {pop && (
        <>
          <div className="rv-j-dim" onClick={hide} aria-hidden="true" />
          <div className="rv-j-pop" role="dialog" aria-modal="true" aria-labelledby="rv-j-pop-title">
            <div className="rv-j-pop-head">
              <h2 id="rv-j-pop-title">{pop === "team" ? JOURNEY.team.title : JOURNEY.promise.title}</h2>
              <button type="button" ref={closeBtn} className="rv-j-x" onClick={hide} aria-label="Close">
                <Ic size={18} sw={2}>{CLOSE}</Ic>
              </button>
            </div>

            {pop === "team" ? (
              <>
                <p>{JOURNEY.team.body}</p>
                <a className="rv-j-btn" href={JOURNEY.team.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsappIcon width={20} height={20} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a className="rv-j-link" href={`tel:${JOURNEY.team.tel}`}>Call {JOURNEY.team.phone}</a>
                <a className="rv-j-link" href={`mailto:${JOURNEY.team.email}`}>{JOURNEY.team.email}</a>
              </>
            ) : (
              <>
                {JOURNEY.promise.body.map((t) => <p key={t}>{t}</p>)}
                <a className="rv-j-btn rv-j-btn-green" href={JOURNEY.promise.link} target="_blank" rel="noopener noreferrer">
                  {JOURNEY.promise.linkLabel}
                </a>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}
