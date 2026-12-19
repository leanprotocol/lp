"use client";

// components/assessment/results-rail.tsx
// "Real people. Real results." on /assessment: every result from the site in
// one row. Phones swipe it; desktop shows four at a time with previous / next
// buttons. Videos load only when played (preload="none").

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Person } from "@/content/assessment";
import { ArrowIcon } from "./assessment-icons";

export function ResultsRail({ head, people }: { head: React.ReactNode; people: Person[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <>
      <div className="ap-results-head">
        <div className="ap-results-title">{head}</div>
        <div className="ap-rail-nav">
          <button type="button" aria-label="Previous results" onClick={() => go(-1)} disabled={atStart}>
            <ArrowIcon style={{ transform: "rotate(180deg)" }} />
          </button>
          <button type="button" aria-label="More results" onClick={() => go(1)} disabled={atEnd}>
            <ArrowIcon />
          </button>
        </div>
      </div>
      <div ref={rail} className="ap-people" role="list" aria-label="Member results">
        {people.map((p) => (
          <figure key={p.name} className="ap-person" role="listitem">
            <div className={"ap-person-media" + (p.image ? " ap-person-photo" : "")}>
              {p.video ? (
                <video
                  src={p.video}
                  poster={p.poster}
                  controls
                  playsInline
                  preload="none"
                  aria-label={`${p.name}, ${p.result.replace("*", "")}`}
                />
              ) : (
                <Image
                  src={p.image!}
                  alt={`${p.name}, before and after: ${p.result.replace("*", "")}`}
                  fill
                  sizes="(max-width: 820px) 236px, 290px"
                />
              )}
            </div>
            <figcaption className="ap-person-meta">
              <b>{p.name}</b>
              <span>{p.result}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
