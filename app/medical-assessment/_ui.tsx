"use client";

/* Shared pieces for /medical-assessment and /medical-assessment/thankyou:
   icons, buttons (with the New Year snow cap), the header, a screen wrapper,
   the New Year layer (snow, stars, crackers) and the analytics helpers.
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

/* Flakes that keep landing on the snow cap of a dark button or card. */
const LANDING: [number, number, number, number][] = [
  [9, 4, 2.6, -0.3], [22, 3, 3.4, -1.9], [37, 5, 2.9, -1.1], [51, 3, 3.1, -2.6], [63, 4, 2.7, -0.7], [78, 3, 3.6, -2.2], [90, 4, 3.0, -1.5],
];

export function SnowLand() {
  return (
    <span className="rv-sfall" aria-hidden="true">
      {LANDING.map(([x, s, d, dl]) => (
        <i key={x} style={{ left: `${x}%`, width: s, height: s, animationDuration: `${d}s`, animationDelay: `${dl}s` }} />
      ))}
    </span>
  );
}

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
      <SnowLand />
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

/* ---------- New Year layer: snow, twinkling stars and crackers ----------
   Sits behind the screens (z-index 1 under 2), so it only shows in open cream
   areas and never covers text, cards or buttons. Values are fixed (not random
   at runtime) so the server and the browser render the same markup. */

/* [crystal?, left %, size, fall s, fall delay s, sway s, sway delay s, spin s] */
const FLAKES: number[][] = [
  [0, 11.4, 4, 12.7, -8.3, 4.6, -3.1, 0],
  [0, 78.4, 5, 12.2, -7.3, 3.6, -3.4, 0],
  [1, 8.4, 16, 14.3, -13.6, 4.7, -3.3, 8.4],
  [0, 25.5, 5, 13.0, -9.6, 3.7, -1.7, 0],
  [0, 22.1, 5, 12.6, -11.0, 3.9, -4.6, 0],
  [1, 76.7, 12, 13.9, -12.3, 4.7, -0.3, 12.6],
  [0, 46.7, 5, 13.2, -13.0, 4.5, -1.9, 0],
  [0, 9.6, 7, 10.4, -0.8, 4.6, -3.1, 0],
  [1, 72.8, 12, 13.0, -2.8, 3.2, -2.9, 10.9],
  [0, 73.7, 7, 14.3, -0.4, 4.3, -3.1, 0],
  [0, 33.3, 4, 9.1, -0.0, 3.7, -1.9, 0],
  [1, 28.4, 18, 12.1, -9.9, 3.8, -0.9, 10.8],
  [0, 46.8, 4, 10.9, -5.3, 4.6, -4.9, 0],
  [0, 65.0, 5, 13.5, -4.9, 4.3, -1.2, 0],
  [1, 76.3, 18, 11.5, -2.9, 4.5, -0.7, 8.8],
  [0, 25.2, 5, 13.9, -13.1, 3.5, -2.9, 0],
  [0, 40.5, 4, 14.2, -10.6, 3.9, -3.3, 0],
  [1, 81.1, 14, 15.9, -4.8, 3.5, -4.3, 10.4],
  [0, 19.6, 8, 12.1, -3.5, 3.5, -4.2, 0],
  [0, 10.8, 4, 11.0, -0.2, 3.1, -3.7, 0],
  [1, 2.2, 14, 14.3, -12.5, 4.1, -0.6, 9.9],
  [0, 9.1, 5, 16.7, -14.7, 4.6, -4.6, 0],
  [0, 52.0, 5, 11.5, -1.7, 4.2, -3.3, 0],
  [1, 94.3, 18, 15.9, -2.1, 3.1, -0.1, 12.3],
  [0, 43.3, 5, 14.7, -2.9, 4.5, -0.5, 0],
  [0, 45.7, 4, 14.6, -4.9, 3.2, -2.4, 0],
  [1, 15.0, 14, 14.7, -5.7, 4.9, -2.5, 11.0],
  [0, 52.2, 6, 9.5, -8.9, 3.3, -2.4, 0],
  [0, 63.2, 8, 9.7, -9.1, 4.3, -4.5, 0],
  [1, 93.0, 14, 10.8, -5.0, 3.0, -0.8, 11.4],
  [0, 70.9, 6, 13.5, -10.2, 4.5, -3.5, 0],
  [0, 86.0, 7, 14.1, -8.2, 3.5, -1.3, 0],
  [1, 42.3, 16, 15.9, -10.3, 3.6, -0.8, 9.6],
  [0, 86.1, 4, 14.1, -0.8, 4.8, -0.9, 0],
  [0, 62.5, 7, 15.4, -12.8, 3.2, -4.0, 0],
  [1, 16.0, 18, 13.0, -7.8, 3.6, -4.8, 10.2],
  [0, 18.6, 8, 11.4, -8.2, 3.7, -0.3, 0],
  [0, 25.4, 6, 12.7, -0.4, 4.8, -0.8, 0],
  [1, 76.0, 18, 10.6, -3.8, 3.9, -3.3, 11.8],
  [0, 33.4, 4, 9.9, -0.4, 4.8, -2.2, 0],
  [0, 43.8, 5, 14.3, -6.9, 4.0, -3.4, 0],
  [1, 85.1, 14, 13.2, -8.4, 4.6, -2.0, 9.8],
  [0, 77.8, 5, 16.2, -14.6, 3.1, -2.7, 0],
  [0, 80.5, 6, 11.8, -8.4, 3.1, -0.7, 0],
  [1, 48.8, 12, 14.3, -8.3, 4.8, -0.0, 13.9],
  [0, 78.2, 5, 14.3, -11.6, 3.2, -0.5, 0],
];

/* [left, top, size, colour, twinkle s, delay s] */
const STARS: [number, number, number, string, number, number][] = [
  [18, 74, 11, "#C9A84C", 2.6, -0.4],
  [352, 96, 9, "#C9A84C", 3.1, -1.6],
  [300, 190, 7, "#E3C877", 2.4, -0.9],
  [34, 420, 8, "#C9A84C", 3.4, -2.2],
  [360, 520, 10, "#D9BD69", 2.9, -0.2],
  [14, 690, 7, "#C9A84C", 3.2, -1.1],
  [196, 30, 9, "#E3C877", 2.2, -1.3],
  [120, 150, 7, "#C9A84C", 2.8, -0.6],
  [372, 300, 8, "#C9A84C", 2.5, -1.9],
  [8, 250, 10, "#D9BD69", 3.0, -0.8],
  [330, 760, 8, "#E3C877", 2.7, -2.4],
];

/* [left, top, scale, colour, delay s, period s] */
const CRACKERS: [number, number, number, string, number, number][] = [
  [318, 96, 1.1, "#C9A84C", 0, 3.6],
  [44, 118, 0.8, "#E3C877", 1.5, 3.6],
  [246, 60, 0.7, "#C8D9A7", 2.6, 3.6],
  [368, 440, 0.75, "#C9A84C", 1.0, 3.6],
  [28, 650, 0.7, "#E3C877", 2.2, 3.6],
];

const FLAKE_ARM = "M12 2v20M12 5.5 9.4 3M12 5.5 14.6 3M12 18.5 9.4 21M12 18.5 14.6 21";

export function Firework({ x, y, scale, color, delay, period = 2.8 }: {
  x: number; y: number; scale: number; color: string; delay: number; period?: number;
}) {
  const ray = { animation: `rvRay ${period}s ease-out ${delay}s infinite`, background: color };
  const glit = { animation: `rvGlit ${period}s ease-out ${delay}s infinite`, background: "#FFF3C4" };
  return (
    <span className="rv-fw" style={{ left: x, top: y, transform: `scale(${scale})` }}>
      {Array.from({ length: 14 }, (_, k) => (
        <i key={`r${k}`} style={{ transform: `rotate(${Math.round((k * 360) / 14)}deg)` }}>
          <b style={ray} />
        </i>
      ))}
      {Array.from({ length: 10 }, (_, k) => (
        <i key={`g${k}`} style={{ transform: `rotate(${k * 36 + 18}deg)` }}>
          <u style={glit} />
        </i>
      ))}
      <em style={{ background: color, animation: `rvFlash ${period}s ease-out ${delay}s infinite` }} />
    </span>
  );
}

export function NewYearLayer() {
  return (
    <div className="rv-ny" aria-hidden="true">
      {FLAKES.map(([crystal, x, s, dur, dl, sway, sdl, spin], i) => (
        <span key={i} style={{ position: "absolute", left: `${x}%`, top: -24, animation: `rvFall ${dur}s linear ${dl}s infinite` }}>
          <span style={{ display: "block", animation: `rvSway ${sway}s ease-in-out ${sdl}s infinite alternate` }}>
            {crystal ? (
              <svg
                width={s} height={s} viewBox="0 0 24 24"
                style={{
                  display: "block", stroke: "#fff", strokeWidth: 1.9, fill: "none", strokeLinecap: "round",
                  filter: "drop-shadow(0 0 1px rgba(25,50,49,.4))", animation: `rvSpin ${spin}s linear infinite`,
                }}
              >
                {[0, 60, 120].map((a) => (
                  <g key={a} transform={`rotate(${a} 12 12)`}>
                    <path d={FLAKE_ARM} />
                  </g>
                ))}
              </svg>
            ) : (
              <span
                style={{
                  display: "block", width: s, height: s, borderRadius: "50%", background: "#fff", opacity: 0.95,
                  boxShadow: "0 0 0 .6px rgba(25,50,49,.14), 0 1px 3px rgba(25,50,49,.18)",
                }}
              />
            )}
          </span>
        </span>
      ))}
      {STARS.map(([x, y, s, c, d, dl], i) => (
        <svg
          key={`s${i}`} width={s} height={s} viewBox="0 0 24 24"
          style={{ position: "absolute", left: x, top: y, fill: c, animation: `rvTwinkle ${d}s ease-in-out ${dl}s infinite` }}
        >
          <path d={NY_STAR} />
        </svg>
      ))}
      {CRACKERS.map(([x, y, sc, c, dl, p], i) => (
        <Firework key={`f${i}`} x={x} y={y} scale={sc} color={c} delay={dl} period={p} />
      ))}
    </div>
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
