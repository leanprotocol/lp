"use client";

/* Shared pieces for /medical-assessment and /medical-assessment/thankyou:
   icons, buttons (with the New Year snow cap), the header, a screen wrapper,
   the New Year backdrop (still streamers, confetti and 2027) and the
   analytics helpers.
   Pure ASCII: symbols are \u escapes (see ARCHITECTURE.md section 12). */

import type { CSSProperties, ReactNode } from "react";

export const RUPEE = "\u20B9";
export const TICK = "\u2713";
export const MINUS = "\u2212";
export const BACK_ARROW = "\u2190";
export const LDQ = "\u201C";
export const RDQ = "\u201D";

/* ---------- icons (24x24 stroke paths) ---------- */
export const ICONS = {
  arrow: "M5 12h13.5|M13 6.5l5.5 5.5-5.5 5.5",
  steth: "M6 3v5a4 4 0 0 0 8 0V3|M10 12v2a5 5 0 0 0 10 0v-1",
  drop: "M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z",
  dropFull: "M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z|M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5",
  bowl: "M4 11h16a8 8 0 0 1-16 0z|M9 7c0-2 1.5-3 3-3M15 8c.5-1.6 2-2.5 3.5-2.2",
  spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z|M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z",
  lock: "M8 11V8a4 4 0 0 1 8 0v3",
  clock: "M12 7.5V12l3 2",
  shield: "M12 3l7 3v6c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6z|M9 12l2 2 4-4",
  phone: "M11 18.5h2",
  check: "M5 12.5l4.5 4.5L19 7.5",
  plan: "M9 8h6M9 12h6M9 16h4",
  run: "M6 21l3-6 3 2v4M9 15l1.5-5 4 1.5L17 14M10.5 10L8 11.5 6 10",
  chat: "M20 12a7.5 7.5 0 0 1-11 6.6L4.5 20l1.4-4.2A7.5 7.5 0 1 1 20 12z|M9 11h6M9 14h4",
  flag: "M5 21V4|M5 4h11l-2 4 2 4H5",
} as const;

/* Extra shapes that are not plain paths. */
const EXTRA: Partial<Record<keyof typeof ICONS, ReactNode>> = {
  steth: <circle cx="20" cy="11" r="2" />,
  lock: <rect x="5" y="11" width="14" height="9" rx="2" />,
  clock: <circle cx="12" cy="12" r="8.5" />,
  phone: <rect x="7" y="2.5" width="10" height="19" rx="2.5" />,
  plan: <rect x="5" y="3.5" width="14" height="17" rx="2" />,
  run: <circle cx="14" cy="4.5" r="2" />,
};

export function Icon({ name, size = 22, sw = 1.8 }: { name: keyof typeof ICONS; size?: number; sw?: number }) {
  return (
    <svg className="rv-ic" width={size} height={size} viewBox="0 0 24 24" strokeWidth={sw} aria-hidden="true">
      {EXTRA[name]}
      {ICONS[name].split("|").map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export const NY_STAR = "M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0z";

/* ---------- buttons ---------- */

export function GoButton({
  children,
  onClick,
  className = "",
  busy = false,
  style,
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  busy?: boolean;
  style?: CSSProperties;
}) {
  return (
    <button type="button" className={`rv-btn rv-go ${className}`} onClick={onClick} aria-busy={busy || undefined} style={style}>
      {children}
      <span className="rv-arr" aria-hidden="true">
        <Icon name="arrow" size={16} sw={2.6} />
      </span>
    </button>
  );
}

export function OffButton({ children }: { children: ReactNode }) {
  return (
    <button type="button" className="rv-btn rv-off" disabled>
      {children}
    </button>
  );
}

export function AppButton({ href }: { href: string }) {
  return (
    <a className="rv-btn rv-ghost" href={href} target="_blank" rel="noopener noreferrer">
      <span style={{ display: "flex", color: "#2D5A4E" }}>
        <Icon name="phone" size={20} />
      </span>
      Download the Lean Protocol app
    </a>
  );
}

/* ---------- frame ---------- */

export function Header({
  onBack,
  chip,
  newYear = false,
  bars,
}: {
  onBack?: () => void;
  chip?: string;
  newYear?: boolean;
  bars?: { total: number; current: number };
}) {
  return (
    <>
      <div className="rv-top">
        <div style={{ width: 40, height: 40, display: "flex", alignItems: "center" }}>
          {onBack ? (
            <button type="button" className="rv-back" onClick={onBack} aria-label="Go back">
              {BACK_ARROW}
            </button>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="rv-logo" src="/logo-cropped.png" alt="Lean Protocol" />
          )}
        </div>
        {onBack && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="rv-logo rv-logo-mid" src="/logo-cropped.png" alt="Lean Protocol" />
        )}
        {newYear ? (
          <span className="rv-chip rv-chip-ny">
            <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true" style={{ fill: "#C9A84C" }}>
              <path d={NY_STAR} />
            </svg>
            NEW YEAR 2027 OFFER
          </span>
        ) : chip ? (
          <span className="rv-chip rv-chip-w">{chip}</span>
        ) : null}
      </div>
      {bars && (
        <div className="rv-bars" aria-hidden="true">
          {Array.from({ length: bars.total }, (_, i) => i + 1).map((i) => (
            <span
              key={i}
              style={{ background: i < bars.current ? "#2D5A4E" : i === bars.current ? "#C9A84C" : "rgba(25,50,49,.12)" }}
            />
          ))}
        </div>
      )}
    </>
  );
}

/* One step = its own scroll area (so every step opens at the top), with its
   action bar as the last child: it sits right under the content and sticks to
   the bottom only on long pages. */
export function Screen({ children, foot, after }: { children: ReactNode; foot?: ReactNode; after?: ReactNode }) {
  return (
    <div className="rv-screen">
      {children}
      {foot && <div className="rv-bar">{foot}</div>}
      {after}
    </div>
  );
}

export function Done({ head, body, children }: { head: ReactNode; body: ReactNode; children?: ReactNode }) {
  return (
    <div className="rv-step" style={{ textAlign: "center", paddingTop: 14 }}>
      <div
        style={{
          width: 96, height: 96, borderRadius: "50%", margin: "0 auto", background: "#193231", color: "#C8D9A7",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42,
          boxShadow: "0 0 0 10px rgba(201,168,76,.2), 0 20px 46px rgba(25,50,49,.3)", animation: "rvPop .5s both",
        }}
        aria-hidden="true"
      >
        {TICK}
      </div>
      <h1 className="rv-h" style={{ marginTop: 28, fontSize: 32, lineHeight: 1.08 }}>{head}</h1>
      <p className="rv-p" style={{ fontSize: 16 }}>{body}</p>
      {children}
    </div>
  );
}

/* ---------- New Year backdrop ----------
   Still, with no animation, so it costs nothing after the first paint: curly
   streamers and confetti drawn by the .rv-ny background (one SVG in
   medical-assessment.css), plus "Happy New Year 2027" set in the empty space at
   the bottom of the frame on the short screens (`year`: intro and questions). It sits behind the screens (z-index 1 under 2), so it
   never covers text, cards or buttons. */

export function NewYearLayer({ year = false }: { year?: boolean }) {
  return (
    <div className="rv-ny" aria-hidden="true">
      {year && (
        <div className="rv-ny-year">
          <span className="rv-ny-hny">Happy New Year</span>
          <span className="rv-ny-num">2027</span>
        </div>
      )}
    </div>
  );
}

/* A still confetti burst (journey map, beside the lean goal).
   [x, y, colour, rotation deg, bar (else dot)] */
const BURST: [number, number, string, number, boolean][] = [
  [26.1, -0.5, "#193231", 115, true],
  [17.1, 9.0, "#193231", 161, false],
  [17.2, 16.8, "#C8D9A7", 23, true],
  [1.9, 27.4, "#193231", 115, false],
  [-5.0, 18.1, "#2D5A4E", 135, true],
  [-14.9, 28.1, "#2D5A4E", 118, true],
  [-17.9, 7.8, "#C8D9A7", 163, true],
  [-17.2, 3.5, "#C9A84C", 104, false],
  [-24.8, -18.8, "#C9A84C", 80, false],
  [-10.2, -13.0, "#2D5A4E", 102, true],
  [-5.2, -16.4, "#2D5A4E", 175, true],
  [3.5, -32.2, "#193231", 96, false],
  [10.2, -14.0, "#C8D9A7", 172, true],
  [18.0, -12.7, "#193231", 30, true],
];

export function ConfettiBurst({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <svg
      aria-hidden="true" width={84} height={84} viewBox="-42 -42 84 84"
      style={{ position: "absolute", left: x - 42, top: y - 42, transform: `scale(${scale})`, pointerEvents: "none" }}
    >
      {BURST.map(([cx, cy, c, r, bar]) =>
        bar ? (
          <rect key={`${cx},${cy}`} x={cx - 3.5} y={cy - 1.8} width={7} height={3.6} rx={1} fill={c} transform={`rotate(${r} ${cx} ${cy})`} />
        ) : (
          <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={2.4} fill={c} />
        ),
      )}
    </svg>
  );
}

/* ---------- analytics ---------- */

export type PixelWindow = {
  oaiq?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  Razorpay?: new (opts: Record<string, unknown>) => {
    open: () => void;
    on: (evt: string, cb: (e: { error?: { description?: string } }) => void) => void;
  };
};

/**
 * Call `fire` once `ready` reports the SDK has loaded, or give up after 6s.
 * The pixels load from the layout with strategy="afterInteractive", which can
 * run AFTER a component's effect; calling straight away would skip silently.
 */
export function whenReady(ready: () => boolean, fire: () => void) {
  if (ready()) {
    try { fire(); } catch { /* a blocked pixel must not break the page */ }
    return;
  }
  let tries = 0;
  const id = window.setInterval(() => {
    tries += 1;
    if (ready()) {
      window.clearInterval(id);
      try { fire(); } catch { /* as above */ }
    } else if (tries >= 40) {
      window.clearInterval(id);
    }
  }, 150);
}

/** GA4 + GTM virtual pageview for a screen. Screens switch without changing
    the URL: Meta can treat a history change as a fresh PageView, which would
    count one visitor several times. */
export function trackView(step: string, title: string) {
  const w = window as unknown as PixelWindow;
  const path = `${window.location.pathname.replace(/\/$/, "")}/${step}`;
  try {
    w.gtag?.("event", "page_view", { page_path: path, page_title: title });
  } catch { /* analytics must not break the page */ }
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "virtual_pageview", page_path: path, funnel_step: step });
}
