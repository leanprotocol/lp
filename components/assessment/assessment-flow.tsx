"use client";

// components/assessment/assessment-flow.tsx
// The left-to-right Lean Protocol flowchart on /assessment, as on the design
// canvas: the blood test opens three tracks, each ends in a consultation, the
// three meet in root cause analysis, and that leads to the 6 months care
// roadmap. Light runs down each track in turn (CSS and SVG animation, 9.3 s
// loop); reduced motion shows the finished chart, still.
//
// Laptops and up: the generated chart (assessment-flow-markup.ts), injected
// once and scaled to fit its frame. This file adds that fit and tap-to-trace:
// tapping a step lights its whole path and dims the rest; tapping it again,
// or Escape, clears it. Same rule as the home page flowchart
// (components/protocol-flow.tsx), done with classes so React never
// re-renders the chart.
//
// Phones (below 820 px): assessment-flow-phone.tsx, a chart of its own that
// fits the screen without scrolling.

import { useEffect, useRef } from "react";
import { FLOW_DESKTOP_HTML } from "./assessment-flow-markup";
import { AssessmentFlowPhone } from "./assessment-flow-phone";
import { linked, type FlowKey as Key } from "./flow-graph";
import "./assessment-flow.css";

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

/* The desktop chart is drawn 1070 px wide (tools: flow.py DESKTOP). On
   narrower laptops and tablets (821-1150 px) it is scaled down to fit its
   frame, so the last step is never cut off. CSS zoom (not a transform) so
   the layout shrinks with it. */
const DESK_W = 1070;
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
  useTrace(desk);
  useFitWidth(desk, DESK_W);

  return (
    <figure className="m-0">
      <div ref={desk} className="af-desk" dangerouslySetInnerHTML={{ __html: FLOW_DESKTOP_HTML }} />
      <div className="af-phone">
        <AssessmentFlowPhone />
      </div>
      <figcaption className="sr-only">
        An at-home metabolic blood test opens three tracks: the hormonal and metabolic report goes to a doctor
        consultation, the medical history to a health coach, and the lifestyle analysis to a dietitian consultation.
        All three meet in a root cause analysis, which leads to the 6 months care roadmap.
      </figcaption>
    </figure>
  );
}
