"use client";

// components/assessment/assessment-flow-phone.tsx
// The Lean Protocol flowchart on phones (below 820 px), from the v4 mobile
// draft. It reads top to bottom: the at-home blood test sends three arrows
// down to the three things we study, each leads straight down to its expert,
// the experts lead into root cause analysis, and that leads to the roadmap.
// A light runs down one row at a time (8.5 s loop, only while the chart is on
// screen) and each card lights up as it arrives. Reduced motion shows the
// finished chart, still.
//
// The arrows are measured from the laid-out cards and redrawn whenever the
// chart resizes, so it fits any phone width without scrolling. After the
// first render everything happens on the DOM in one effect, so React never
// re-renders the chart.

import { useEffect, useRef } from "react";
import { flowPhone, priceLabel } from "@/content/assessment";
import type { FlowKey } from "./flow-graph";
import "./assessment-flow-phone.css";

// from, to, stage it runs in. Every arrow is straight and vertical, down the middle of its column.
const E: Array<[FlowKey, FlowKey, number]> = [
  ["test", "panel", 0], ["test", "history", 0], ["test", "life", 0],
  ["panel", "doctor", 1], ["history", "coach", 1], ["life", "diet", 1],
  ["doctor", "root", 2], ["coach", "root", 2], ["diet", "root", 2],
  ["root", "plan", 3],
];

// ms: the test lights, then the light runs down one row at a time; hold, fade, loop.
const STAGE: Array<[number, number]> = [[600, 1200], [1650, 2250], [2700, 3300], [3750, 4300]];
const HOLD = 7400;
const FADE = 8000;
const LOOP = 8500;

const ICON: Record<FlowKey, React.ReactNode> = {
  test: <><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" /><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" /></>,
  panel: <><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7 15h10" /></>,
  history: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 3v2h6V3M8.5 10h7M8.5 14h7M8.5 18h4" /></>,
  life: <path d="M3 12h4l2.5-6 5 12 2.5-6H21" />,
  doctor: <><path d="M6 3H5a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M9 15a6 6 0 0 0 12 0v-3" /><circle cx="21" cy="10" r="2" /></>,
  coach: <><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 9h8M8 12.5h5" /></>,
  diet: <><path d="M12 7c-2-2.5-7-2-7 3.5C5 15 8 21 10.5 21c1 0 1-.6 1.5-.6s.5.6 1.5.6C16 21 19 15 19 10.5 19 5 14 4.5 12 7z" /><path d="M12 7c0-2 1-3.5 3-4" /></>,
  root: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.9-3.9M8.5 11h5M11 8.5v5" /></>,
  plan: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8 14.5l2.5 2.5 5-5" /></>,
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SVG_NS = "http://www.w3.org/2000/svg";

type Edge = { g: SVGGElement; fill: SVGPathElement; head: SVGCircleElement; len: number; stage: number; to: FlowKey };

function Ic({ k }: { k: FlowKey }) {
  return (
    <span className="afm-ic">
      <svg viewBox="0 0 24 24">{ICON[k]}</svg>
    </span>
  );
}

/* A full-width card: blood test, root cause, roadmap. */
function Step({ k }: { k: FlowKey }) {
  return (
    <div className="afm-step afm-wide" data-k={k}>
      <Ic k={k} />
      <span className="afm-sl">{flowPhone.labels[k]}</span>
    </div>
  );
}

/* One of the two rows of three: what we study, then who goes through it with you. */
function Track({ k }: { k: FlowKey }) {
  return (
    <div className="afm-track" data-k={k}>
      <Ic k={k} />
      <b>{flowPhone.labels[k]}</b>
    </div>
  );
}

export function AssessmentFlowPhone() {
  const chartRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const edgesRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const chart = chartRef.current;
    const svg = svgRef.current;
    const gEdges = edgesRef.current;
    if (!chart || !svg || !gEdges) return;
    const cards = Array.from(chart.querySelectorAll<HTMLElement>("[data-k]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let edges: Edge[] = [];
    let t0 = 0;
    let running = false;
    let started = false;
    let raf = 0;
    let alive = true;

    // Draw the state of the story at time t.
    const paint = (t: number) => {
      const fade = !still && t > HOLD ? clamp01((t - HOLD) / (FADE - HOLD)) : 0;
      const lit = new Set<FlowKey>();
      if (still || (t >= 150 && t < FADE)) lit.add("test");
      for (const e of edges) {
        const [s, f] = STAGE[e.stage];
        const p = still ? 1 : ease(clamp01((t - s) / (f - s)));
        e.fill.style.strokeDashoffset = String(e.len * (1 - p));
        e.fill.style.strokeOpacity = String(1 - fade);
        const moving = p > 0 && p < 1;
        e.head.style.opacity = moving ? "1" : "0";
        if (moving) {
          const pt = e.fill.getPointAtLength(p * e.len);
          e.head.setAttribute("cx", String(pt.x));
          e.head.setAttribute("cy", String(pt.y));
        }
        const done = p >= 1 && fade < 0.5;
        e.g.classList.toggle("afm-done", done);
        if (done) lit.add(e.to);
      }
      for (const c of cards) c.classList.toggle("afm-lit", lit.has(c.dataset.k as FlowKey));
    };

    const el = <K extends "g" | "path" | "circle">(tag: K, cls: string) => {
      const n = document.createElementNS(SVG_NS, tag) as SVGElementTagNameMap[K];
      n.setAttribute("class", cls);
      return n;
    };

    // Arrows, measured from the cards.
    const draw = () => {
      const W = chart.clientWidth;
      const H = chart.clientHeight;
      if (!W || !H) return; // hidden on laptops and up
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const pos = (k: FlowKey) => {
        const n = chart.querySelector<HTMLElement>(`[data-k="${k}"]`)!;
        return { t: n.offsetTop, b: n.offsetTop + n.offsetHeight, cx: n.offsetLeft + n.offsetWidth / 2 };
      };
      gEdges.replaceChildren();
      edges = E.map(([a, b, stage]) => {
        const A = pos(a);
        const B = pos(b);
        const x = a === "test" ? B.cx : A.cx;
        const d = `M${x} ${A.b + 2} V${B.t - 3}`;
        const g = el("g", "afm-edge");
        const trk = el("path", "afm-trk");
        const fill = el("path", "afm-fill");
        const head = el("circle", "afm-head");
        trk.setAttribute("d", d);
        fill.setAttribute("d", d);
        head.setAttribute("r", "2.8");
        g.append(trk, fill, head);
        gEdges.append(g);
        const len = fill.getTotalLength();
        fill.style.strokeDasharray = `${len} ${len}`;
        return { g, fill, head, len, stage, to: b };
      });
      paint(still ? LOOP : started ? performance.now() - t0 : 0);
    };

    const frame = () => {
      if (!running) return;
      let t = performance.now() - t0;
      if (t >= LOOP) {
        t0 = performance.now();
        t = 0;
      }
      paint(t);
      raf = requestAnimationFrame(frame);
    };

    // Play while the chart is on screen; rest while it is not.
    const io = new IntersectionObserver(
      ([en]) => {
        if (still) return;
        if (en.isIntersecting) {
          if (!started) {
            started = true;
            t0 = performance.now();
          }
          if (!running) {
            running = true;
            raf = requestAnimationFrame(frame);
          }
        } else {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(chart);

    const ro = new ResizeObserver(draw);
    ro.observe(chart);
    document.fonts?.ready.then(() => {
      if (alive) draw();
    });

    return () => {
      alive = false;
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <figure className="afm">
      <div className="afm-shell">
        <i className="afm-cn afm-tl" />
        <i className="afm-cn afm-bl" />
        <i className="afm-cn afm-br" />
        <span className="afm-eyelet" aria-hidden="true" />
        <div className="afm-tag" role="img" aria-label={`Price: ${priceLabel}`}>
          <svg viewBox="0 0 110 164" aria-hidden="true">
            <defs>
              <linearGradient id="afm-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#DECB97" />
                <stop offset=".5" stopColor="#C9A84C" />
                <stop offset="1" stopColor="#A69047" />
              </linearGradient>
              <linearGradient id="afm-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F9F7F2" />
                <stop offset=".5" stopColor="#C9A84C" />
                <stop offset="1" stopColor="#837941" />
              </linearGradient>
              <linearGradient id="afm-gleam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#F9F7F2" stopOpacity="0" />
                <stop offset=".5" stopColor="#F9F7F2" stopOpacity=".55" />
                <stop offset="1" stopColor="#F9F7F2" stopOpacity="0" />
              </linearGradient>
              <clipPath id="afm-tagclip">
                <path d="M30 40 H80 L106 66 V152 Q106 160 98 160 H12 Q4 160 4 152 V66 Z" />
              </clipPath>
            </defs>
            <path d="M55 1 C49 17 47 36 55 56" fill="none" stroke="#F9F7F2" strokeWidth="2" strokeLinecap="round" />
            <path d="M55 1 C61 15 63 38 55 56" fill="none" stroke="#A8BEB7" strokeWidth="2" strokeLinecap="round" />
            <path d="M30 40 H80 L106 66 V152 Q106 160 98 160 H12 Q4 160 4 152 V66 Z" fill="url(#afm-gold)" />
            <g clipPath="url(#afm-tagclip)">
              <rect className="afm-shine" x="10" y="20" width="44" height="170" fill="url(#afm-gleam)" />
            </g>
            <path
              d="M32.5 46 H77.5 L100 68 V150 Q100 154 96 154 H14 Q10 154 10 150 V68 Z"
              fill="none"
              stroke="#193231"
              strokeOpacity=".45"
              strokeWidth="1.4"
              strokeDasharray="3.5 3"
            />
            <circle cx="55" cy="58" r="10" fill="none" stroke="url(#afm-ring)" strokeWidth="3.4" />
            <circle cx="55" cy="58" r="6.8" fill="#193231" />
            <text x="55" y="114" textAnchor="middle" fontSize="27" letterSpacing="-.6" fill="#F9F7F2" fillOpacity=".45">
              {priceLabel}
            </text>
            <text x="55" y="113" textAnchor="middle" fontSize="27" letterSpacing="-.6" fill="#193231">
              {priceLabel}
            </text>
            <line x1="26" y1="128" x2="84" y2="128" stroke="#193231" strokeOpacity=".5" strokeWidth="1.4" />
          </svg>
        </div>

        <p className="afm-kicker">{flowPhone.kicker}</p>
        <div className="afm-box">
          <div ref={chartRef} className="afm-chart" aria-hidden="true">
            <svg ref={svgRef} className="afm-lines">
              <defs>
                <filter id="afm-glow" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="2000">
                  <feGaussianBlur stdDeviation="2.6" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <marker id="afm-mdim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto">
                  <path d="M0 0 L10 5 L0 10 Z" fill="rgba(201,168,76,.55)" />
                </marker>
                <marker id="afm-mgold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
                  <path d="M0 0 L10 5 L0 10 Z" fill="#C9A84C" />
                </marker>
              </defs>
              <g ref={edgesRef} />
            </svg>

            <Step k="test" />
            <Track k="panel" />
            <Track k="history" />
            <Track k="life" />
            <Track k="doctor" />
            <Track k="coach" />
            <Track k="diet" />
            <Step k="root" />
            <Step k="plan" />
          </div>
        </div>
      </div>
      <p className="afm-note">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" />
        </svg>
        {flowPhone.labNote}
      </p>
      <figcaption className="afm-sr">{flowPhone.summary}</figcaption>
    </figure>
  );
}
