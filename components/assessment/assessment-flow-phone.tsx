"use client";

// components/assessment/assessment-flow-phone.tsx
// The Lean Protocol flowchart on phones (below 820 px), from the mobile
// draft. It still reads left to right, in five columns of icons with short
// labels under them, so it fits any phone width without scrolling. A light
// travels down each stage in turn (13.8 s loop, run only while the chart is
// on screen) and the caption card under the chart names each stage as it
// lights up.
//
// Tapping a step lights its whole path and shows that step's caption; tapping
// a dot lights that stage. Tap it again, tap elsewhere on the panel or press
// Escape to clear. Reduced motion shows the finished chart, still.
//
// The connectors are measured from the laid-out icons and redrawn whenever
// the chart resizes. After the first render everything happens on the DOM in
// one effect, so React never re-renders the chart.

import { useEffect, useRef } from "react";
import { flowPhone, priceLabel } from "@/content/assessment";
import { linked, type FlowKey } from "./flow-graph";
import "./assessment-flow-phone.css";

type Shape = "split" | "across" | "merge";

// from, to, shape, stage it travels in (0-3), track (1 top, 2 middle, 3 bottom, 0 single)
const E: Array<[FlowKey, FlowKey, Shape, number, number]> = [
  ["test", "panel", "split", 0, 1], ["test", "history", "split", 0, 2], ["test", "life", "split", 0, 3],
  ["panel", "doctor", "across", 1, 1], ["history", "coach", "across", 1, 2], ["life", "diet", "across", 1, 3],
  ["doctor", "root", "merge", 2, 1], ["coach", "root", "merge", 2, 2], ["diet", "root", "merge", 2, 3],
  ["root", "plan", "across", 3, 0],
];

// Which of the five captions each step belongs to.
const CAPTION_OF: Record<FlowKey, number> = { test: 0, panel: 1, history: 1, life: 1, doctor: 2, coach: 2, diet: 2, root: 3, plan: 4 };

// Timeline in ms: each stage travels in turn, then pauses so its caption can be read.
const STAGE: Array<[number, number]> = [[1500, 2500], [4000, 5000], [6500, 7500], [9000, 10000]];
const HOLD = 12600;
const FADE = 13300;
const LOOP = 13800;
const COMET = 34;

const NODES: Array<{ k: FlowKey; col: number; row: number; solo?: boolean; icon: React.ReactNode }> = [
  { k: "test", col: 1, row: 2, solo: true, icon: <><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" /><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" /></> },
  { k: "panel", col: 2, row: 1, icon: <><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7 15h10" /></> },
  { k: "history", col: 2, row: 2, icon: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 3v2h6V3M8.5 10h7M8.5 14h7M8.5 18h4" /></> },
  { k: "life", col: 2, row: 3, icon: <path d="M3 12h4l2.5-6 5 12 2.5-6H21" /> },
  { k: "doctor", col: 3, row: 1, icon: <><path d="M6 3H5a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M9 15a6 6 0 0 0 12 0v-3" /><circle cx="21" cy="10" r="2" /></> },
  { k: "coach", col: 3, row: 2, icon: <><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 9h8M8 12.5h5" /></> },
  { k: "diet", col: 3, row: 3, icon: <><path d="M12 7c-2-2.5-7-2-7 3.5C5 15 8 21 10.5 21c1 0 1-.6 1.5-.6s.5.6 1.5.6C16 21 19 15 19 10.5 19 5 14 4.5 12 7z" /><path d="M12 7c0-2 1-3.5 3-4" /></> },
  { k: "root", col: 4, row: 2, solo: true, icon: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.9-3.9M8.5 11h5M11 8.5v5" /></> },
  { k: "plan", col: 5, row: 2, solo: true, icon: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8 14.5l2.5 2.5 5-5" /></> },
];

/* Rounded right-angle route, sideways: across, then up or down, then across. */
function route(x1: number, y1: number, x2: number, y2: number, mx: number) {
  if (Math.abs(y1 - y2) < 1) return `M${x1} ${y1} H${x2}`;
  const s = Math.sign(y2 - y1);
  const r = Math.max(0, Math.min(7, Math.abs(y2 - y1) / 2, mx - x1, x2 - mx));
  return `M${x1} ${y1} H${mx - r} Q${mx} ${y1} ${mx} ${y1 + s * r} V${y2 - s * r} Q${mx} ${y2} ${mx + r} ${y2} H${x2}`;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SVG_NS = "http://www.w3.org/2000/svg";

type Edge = {
  g: SVGGElement;
  fill: SVGPathElement;
  comet: SVGPathElement;
  head: SVGCircleElement;
  len: number;
  stage: number;
  a: FlowKey;
  b: FlowKey;
};
type Focus = { node: FlowKey } | { caption: number } | null;

export function AssessmentFlowPhone() {
  const shellRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const edgesRef = useRef<SVGGElement>(null);
  const capRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = shellRef.current;
    const chart = chartRef.current;
    const svg = svgRef.current;
    const gEdges = edgesRef.current;
    const cap = capRef.current;
    if (!shell || !chart || !svg || !gEdges || !cap) return;
    const capStep = cap.querySelector<HTMLElement>(".afm-capstep");
    const capTitle = cap.querySelector<HTMLElement>(".afm-captitle");
    const capText = cap.querySelector<HTMLElement>(".afm-captext");
    if (!capStep || !capTitle || !capText) return;
    const dots = Array.from(cap.querySelectorAll<HTMLButtonElement>("[data-caption]"));
    const nodes = Array.from(chart.querySelectorAll<HTMLButtonElement>("[data-k]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let edges: Edge[] = [];
    let t0 = 0;
    let running = false;
    let started = false;
    let raf = 0;
    let shown = "";
    let focus: Focus = null;
    let alive = true;

    const captionAt = (t: number) => (still ? 0 : t < 2500 ? 0 : t < 5000 ? 1 : t < 7500 ? 2 : t < 10000 ? 3 : 4);
    const currentT = () => (still ? LOOP : !started ? 0 : performance.now() - t0);

    const showCap = (key: string, k: number, c: { title: string; text: string }) => {
      if (key === shown) return;
      shown = key;
      capStep.textContent = `Step ${k + 1} of 5`;
      capTitle.textContent = c.title;
      capText.textContent = c.text;
      dots.forEach((d, i) => (i === k ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current")));
      // Restart the slide-in.
      cap.classList.remove("afm-swap");
      cap.getBoundingClientRect();
      cap.classList.add("afm-swap");
    };
    const showCaption = (k: number) => showCap("s" + k, k, flowPhone.stages[k]);

    // Draw the state of the story at time t.
    const paint = (t: number) => {
      const fade = !still && t > HOLD ? clamp01((t - HOLD) / (FADE - HOLD)) : 0;
      const lit = new Set<FlowKey>();
      if (still || (t >= 120 && t < FADE)) lit.add("test");
      for (const e of edges) {
        const [s, f] = STAGE[e.stage];
        const p = still ? 1 : ease(clamp01((t - s) / (f - s)));
        e.fill.style.strokeDashoffset = String(e.len * (1 - p));
        e.fill.style.strokeOpacity = String(1 - fade);
        const moving = p > 0 && p < 1;
        e.comet.style.opacity = moving ? "1" : "0";
        e.head.style.opacity = moving ? "1" : "0";
        if (moving) {
          const h = p * e.len;
          e.comet.style.strokeDashoffset = String(COMET - h);
          const pt = e.fill.getPointAtLength(h);
          e.head.setAttribute("cx", String(pt.x));
          e.head.setAttribute("cy", String(pt.y));
        }
        const done = p >= 1 && fade < 0.5;
        e.g.classList.toggle("afm-done", done);
        if (done) lit.add(e.b);
      }
      for (const n of nodes) n.classList.toggle("afm-lit", lit.has(n.dataset.k as FlowKey));
      if (!focus) showCaption(captionAt(t));
    };

    const markFocus = () => {
      const on: Set<FlowKey> | null = !focus
        ? null
        : "node" in focus
          ? linked(focus.node)
          : new Set((Object.keys(CAPTION_OF) as FlowKey[]).filter((k) => focus && "caption" in focus && CAPTION_OF[k] === focus.caption));
      chart.classList.toggle("afm-focus", !!on);
      for (const n of nodes) {
        const k = n.dataset.k as FlowKey;
        n.classList.toggle("afm-on", !!on && on.has(k));
        n.setAttribute("aria-pressed", String(!!focus && "node" in focus && focus.node === k));
      }
      for (const e of edges) e.g.classList.toggle("afm-on", !!on && on.has(e.a) && on.has(e.b));
      if (focus && "node" in focus) {
        const k = focus.node;
        const own = (flowPhone.steps as Partial<Record<FlowKey, { title: string; text: string }>>)[k];
        showCap("n" + k, CAPTION_OF[k], own ?? flowPhone.stages[CAPTION_OF[k]]);
      } else if (focus) showCaption(focus.caption);
      else showCaption(captionAt(currentT()));
    };

    const el = <K extends "g" | "path" | "circle">(tag: K, cls: string) => {
      const n = document.createElementNS(SVG_NS, tag) as SVGElementTagNameMap[K];
      n.setAttribute("class", cls);
      return n;
    };

    // Connectors, measured from the icons (offsets ignore the lift on lit steps).
    const draw = () => {
      const W = chart.clientWidth;
      const H = chart.clientHeight;
      if (!W || !H) return; // hidden on laptops and up
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const pos = (k: FlowKey) => {
        const n = chart.querySelector<HTMLElement>(`[data-k="${k}"]`)!;
        return { l: n.offsetLeft, r: n.offsetLeft + n.offsetWidth, h: n.offsetHeight, cy: n.offsetTop + n.offsetHeight / 2 };
      };
      gEdges.replaceChildren();
      edges = E.map(([a, b, shape, stage, track]) => {
        const A = pos(a);
        const B = pos(b);
        const mx = (A.r + B.l) / 2;
        // The three tracks enter root cause analysis one above the other.
        const y2 = shape === "merge" ? B.cy + (track - 2) * B.h * 0.2 : shape === "across" ? A.cy : B.cy;
        const d = route(A.r + 3, A.cy, B.l - 3, y2, mx);
        const g = el("g", "afm-edge");
        const trk = el("path", "afm-trk");
        const fill = el("path", "afm-fill");
        const comet = el("path", "afm-comet");
        const head = el("circle", "afm-head");
        for (const p of [trk, fill, comet]) p.setAttribute("d", d);
        head.setAttribute("r", "3");
        g.append(trk, fill, comet, head);
        gEdges.append(g);
        const len = fill.getTotalLength();
        fill.style.strokeDasharray = `${len} ${len}`;
        comet.style.strokeDasharray = `${COMET} ${len + COMET}`;
        return { g, fill, comet, head, len, stage, a, b };
      });
      paint(currentT());
      markFocus();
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
    const play = (fromStart: boolean) => {
      if (still) return;
      if (fromStart) {
        t0 = performance.now();
        started = true;
      }
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    // Start the story when the chart comes into view; rest while it is off screen.
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) play(!started);
        else {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(chart);

    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const n = t?.closest<HTMLElement>("[data-k]");
      const d = t?.closest<HTMLElement>("[data-caption]");
      if (n && shell.contains(n)) {
        const k = n.dataset.k as FlowKey;
        focus = focus && "node" in focus && focus.node === k ? null : { node: k };
      } else if (d && shell.contains(d)) {
        const c = Number(d.dataset.caption);
        focus = focus && "caption" in focus && focus.caption === c ? null : { caption: c };
      } else if (focus) focus = null;
      else return;
      markFocus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focus) {
        focus = null;
        markFocus();
      }
    };
    shell.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);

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
      shell.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const first = flowPhone.stages[0];
  return (
    <div className="afm">
      <p className="afm-hint">{flowPhone.hint}</p>
      <div ref={shellRef} className="afm-shell">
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

        <div className="afm-chartbox">
          <div ref={chartRef} className="afm-chart" role="group" aria-label="Lean Protocol flowchart, left to right">
            <svg ref={svgRef} className="afm-lines" aria-hidden="true">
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
                  <path d="M0 0 L10 5 L0 10 Z" fill="rgba(201,168,76,.5)" />
                </marker>
                <marker id="afm-mgold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
                  <path d="M0 0 L10 5 L0 10 Z" fill="#C9A84C" />
                </marker>
              </defs>
              <g ref={edgesRef} />
            </svg>
            {NODES.map((n) => (
              <button
                key={n.k}
                type="button"
                className={"afm-node" + (n.solo ? " afm-solo" : "")}
                data-k={n.k}
                aria-pressed={false}
                style={{ gridColumn: n.col, gridRow: n.row }}
              >
                <span className="afm-ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {n.icon}
                  </svg>
                </span>
                <span className="afm-lb">{flowPhone.labels[n.k]}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={capRef} className="afm-cap">
          <div className="afm-caprow">
            <span className="afm-capstep">Step 1 of 5</span>
            <span className="afm-dots" role="group" aria-label="Stages">
              {flowPhone.stages.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  data-caption={i}
                  aria-label={`Step ${i + 1}: ${s.title}`}
                  aria-current={i === 0 ? "step" : undefined}
                />
              ))}
            </span>
          </div>
          <p className="afm-captitle">{first.title}</p>
          <p className="afm-captext">{first.text}</p>
        </div>
      </div>
      <p className="afm-note">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" />
        </svg>
        {flowPhone.labNote}
      </p>
    </div>
  );
}
