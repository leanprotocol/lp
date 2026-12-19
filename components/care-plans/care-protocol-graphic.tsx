"use client";

// components/care-plans/care-protocol-graphic.tsx
// "A Weight Management Protocol built for you!" - the animated protocol
// graphic (desktop and mobile SVGs with their own scoped styles), placed on
// /care-plans right after the plan selector.
//
// The artwork lives in public/care-plans/protocol-graphic.html (~530 KB, the
// designer's block with its <script> removed). It is fetched only when the
// section comes near the viewport, so it never slows the plans above it.
// The designer's script is ported to the effect below: the pause button,
// pausing while off-screen, and prefers-reduced-motion all behave as before.
// The words are drawn as shapes inside the SVG, so wording changes need a
// new export of the file.

import { useEffect, useRef, useState } from "react";
import { protocolGraphic } from "@/content/care-plans";

export function CareProtocolGraphic() {
  const sectionRef = useRef<HTMLElement>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const [markup, setMarkup] = useState<string | null>(null);

  // Load the artwork when the section is within ~600px of the viewport.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let cancelled = false;
    const load = () => {
      fetch(protocolGraphic.src)
        .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
        .then((html) => {
          if (!cancelled) setMarkup(html);
        })
        .catch((e) => console.error("[care-protocol-graphic]", e));
    };
    if (typeof IntersectionObserver === "undefined") {
      load();
      return () => {
        cancelled = true;
      };
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  // The designer's play/pause logic, run once the markup is in the page.
  useEffect(() => {
    if (!markup) return;
    const wrap = holderRef.current?.querySelector<HTMLElement>(".lp-care");
    if (!wrap) return;
    const button = wrap.querySelector<HTMLButtonElement>("button.lp-toggle");
    const graphics = Array.from(
      wrap.querySelectorAll<SVGSVGElement>(":scope > svg")
    );
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = pref.matches;
    let visible = true;

    const sync = () => {
      if (button) {
        button.toggleAttribute("data-paused", paused);
        button.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
      }
      for (const g of graphics) {
        if (paused || !visible || !g.clientWidth) g.pauseAnimations();
        else g.unpauseAnimations();
      }
    };
    const onClick = () => {
      paused = !paused;
      wrap.setAttribute("data-optin", "");
      sync();
    };
    const onPref = () => {
      paused = pref.matches;
      wrap.removeAttribute("data-optin");
      sync();
    };

    button?.addEventListener("click", onClick);
    pref.addEventListener("change", onPref);
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      io.observe(wrap);
    }
    let ro: ResizeObserver | undefined;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(sync);
      ro.observe(wrap);
    }
    sync();
    if (button) button.hidden = false;

    return () => {
      button?.removeEventListener("click", onClick);
      pref.removeEventListener("change", onPref);
      io?.disconnect();
      ro?.disconnect();
    };
  }, [markup]);

  return (
    <section
      ref={sectionRef}
      aria-label={protocolGraphic.label}
      className="bg-[#F9F7F2] px-4 pb-10 md:px-7 md:pb-[90px]"
    >
      <div className="mx-auto max-w-[1360px]">
        {markup ? (
          <div
            ref={holderRef}
            className="mx-auto max-w-[1440px]"
            dangerouslySetInnerHTML={{ __html: markup }}
          />
        ) : (
          /* Reserves the artwork's space (desktop 1280 x 824) while it loads. */
          <div
            aria-hidden="true"
            className="mx-auto aspect-[390/851] w-full max-w-[650px] rounded-[16px] bg-[#0c2827] md:aspect-[1280/824] md:max-w-none md:rounded-[32px]"
          />
        )}
        <p className="mt-3 text-center text-[11.5px] leading-relaxed text-[rgba(28,43,34,0.55)] md:mt-4 md:text-[13px]">
          {protocolGraphic.note}
        </p>
      </div>
    </section>
  );
}
