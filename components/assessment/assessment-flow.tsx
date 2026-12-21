"use client";

// components/assessment/assessment-flow.tsx
// The left-to-right Lean Protocol flowchart on /assessment, as on the design
// canvas: the blood test opens three tracks, each ends in a consultation, the
// three meet in root cause analysis, and that leads to the 6 months care
// roadmap. Light runs down each track in turn (CSS and SVG animation, 9.3 s
// loop); reduced motion shows the finished chart, still.
//
// The markup is generated (assessment-flow-markup.ts) and injected once - a
// desktop chart and a compact phone chart, each scaled to fit its frame, so
// neither scrolls sideways. This file adds that fit and tap-to-trace: tapping a step lights its whole path and dims the
// rest; tapping it again, or Escape, clears it. Same rule as the home page
// flowchart (components/protocol-flow.tsx), done with classes so React never
// re-renders the chart.

import { useEffect, useRef } from "react";
import { FLOW_DESKTOP_HTML, FLOW_MOBILE_HTML } from "./assessment-flow-markup";
import "./assessment-flow.css";

type Key = "test" | "panel" | "history" | "life" | "doctor" | "coach" | "diet" | "root" | "plan";

const EDGES: Array<[Key, Key]> = [
  ["test", "panel"], ["test", "history"], ["test", "life"],
  ["panel", "doctor"], ["history", "coach"], ["life", "diet"],
  ["doctor", "root"], ["coach", "root"], ["diet", "root"],
  ["root", "plan"],
];

/* Every step upstream and downstream of k, k included. */
function linked(k: Key): Set<Key> {
  const on = new Set<Key>([k]);
  for (const dir of [0, 1] as const) {
    const q: Key[] = [k];
    while (q.length) {
      const cur = q.shift()!;
      for (const e of EDGES) {
        const from = e[dir];
        const to = e[1 - dir];
        if (from === cur && !on.has(to)) {
          on.add(to);
          q.push(to);
        }
      }
    }
  }
  return on;
}

function useTrace(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const host = root.querySelector<HTMLElement>(".af-host");
    if (!host) return;
    let focus: Key | null = null;

    const paint = () => {
      const on = focus ? linked(focus) : null;
      host.classList.toggle("af-focus", !!focus);
      host.querySelectorAll<HTMLElement>("[data-k]").forEach((n) => {
        const k = n.dataset.k as Key;
        n.classList.toggle("af-on", !!on && on.has(k));
        n.classList.toggle("af-off", !!on && !on.has(k));
        n.setAttribute("aria-pressed", String(focus === k));
      });
      host.querySelectorAll<SVGGElement>("g[data-a]").forEach((g) => {
        const a = g.dataset.a as Key;
        const b = g.dataset.b as Key;
        const lit = !!on && on.has(a) && on.has(b);
        g.classList.toggle("af-eon", lit);
        g.classList.toggle("af-eoff", !!on && !lit);
      });
    };

    const onClick = (e: MouseEvent) => {
      const n = (e.target as Element | null)?.closest<HTMLElement>("[data-k]");
      if (!n || !host.contains(n)) return;
      const k = n.dataset.k as Key;
      focus = focus === k ? null : k;
      paint();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focus) {
        focus = null;
        paint();
      }
    };
    host.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      host.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [ref]);
}

/* Drawn widths of the two charts (tools: flow.py DESKTOP and PHONE). Each is
   scaled down to fit its frame, so the last step is never cut off and
   nothing scrolls sideways. CSS zoom (not a transform) so the layout shrinks
   with it. */
const DESK_W = 1070;
const PHONE_W = 500;
function useFitWidth(ref: React.RefObject<HTMLDivElement | null>, drawnWidth: number) {
  useEffect(() => {
    const host = ref.current?.querySelector<HTMLElement>(".af-host");
    const box = host?.parentElement;
    if (!host || !box || typeof ResizeObserver === "undefined") return;
    const fit = () => {
      const cs = getComputedStyle(box);
      const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (avail <= 0) return;
      host.style.zoom = String(Math.min(1, avail / drawnWidth));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    fit();
    return () => ro.disconnect();
  }, [ref, drawnWidth]);
}

export function AssessmentFlow() {
  const desk = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  useTrace(desk);
  useTrace(phone);
  useFitWidth(desk, DESK_W);
  useFitWidth(phone, PHONE_W);

  return (
    <figure className="m-0">
      <div ref={desk} className="af-desk" dangerouslySetInnerHTML={{ __html: FLOW_DESKTOP_HTML }} />
      <div ref={phone} className="af-phone" dangerouslySetInnerHTML={{ __html: FLOW_MOBILE_HTML }} />
      <figcaption className="sr-only">
        An at-home metabolic blood test opens three tracks: the hormonal and metabolic report goes to a doctor
        consultation, the medical history to a health coach, and the lifestyle analysis to a dietitian consultation.
        All three meet in a root cause analysis, which leads to the 6 months care roadmap.
      </figcaption>
    </figure>
  );
}
