"use client";

// components/assessment/results-rail.tsx
// "Real people. Real results." on /assessment, on desktop and phones: the
// section pins in place and scrolling down moves the strip of results
// sideways, one pixel across per pixel scrolled, until the last card is in
// view; then the page carries on. Same idea as the home page
// (components/testimonials-carousel.tsx), measured from the strip so the
// section is exactly as tall as the travel needs.
//
// Before the script runs, without JavaScript, or with reduced motion turned
// on, it is an ordinary row you can swipe or scroll, so no card is ever out
// of reach. Videos load only when played (preload="none").

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { results } from "@/content/assessment";

export function ResultsRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [film, setFilm] = useState(false);

  // Film mode unless the visitor asked for reduced motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setFilm(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const sec = sectionRef.current;
    const track = trackRef.current;
    if (!sec || !track) return;
    if (!film) {
      sec.style.height = "";
      track.style.transform = "";
      return;
    }
    let distance = 0;
    let headH = 0;
    let frame = 0;

    const read = () => {
      frame = 0;
      const r = sec.getBoundingClientRect();
      const shift = Math.min(distance, Math.max(0, headH - r.top));
      track.style.transform = `translate3d(${-shift}px, 0, 0)`;
    };
    const measure = () => {
      headH = document.querySelector<HTMLElement>(".ap-header")?.offsetHeight ?? 0;
      sec.style.setProperty("--ap-head", `${headH}px`);
      const view = track.parentElement?.clientWidth ?? window.innerWidth;
      distance = Math.max(0, track.scrollWidth - view);
      const pinned = sec.querySelector<HTMLElement>(".ap-film-pin")?.offsetHeight ?? window.innerHeight;
      sec.style.height = `${pinned + distance}px`;
      read();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
      sec.style.height = "";
      track.style.transform = "";
    };
  }, [film]);

  return (
    <section id="results" ref={sectionRef} className={"ap-results" + (film ? " ap-film" : "")}>
      <div className="ap-film-pin">
        <div className="ap-wrap ap-results-head">
          <h2 className="ap-h2">
            {results.titleA} <em>{results.titleAccent}</em>
          </h2>
          <p className="ap-results-sub">
            {results.sub}
            {film && <span className="ap-film-hint"> Keep scrolling {"\u2192"}</span>}
          </p>
        </div>
        <div className="ap-film-view">
          <div ref={trackRef} className="ap-people" role="list" aria-label="Member results">
            {results.people.map((p) => (
              <figure key={p.name} className="ap-person" role="listitem">
                <div className="ap-person-media">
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
                      sizes="(max-width: 820px) 236px, 300px"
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
        </div>
        <p className="ap-wrap ap-results-note">{results.note}</p>
      </div>
    </section>
  );
}
