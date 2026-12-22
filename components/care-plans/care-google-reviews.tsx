"use client";

import { googleReviews } from "@/content/care-plans";
import styles from "@/components/campaign/campaign.module.css";

type Shot = (typeof googleReviews.shots)[number];

function ReviewCard({ s, mobile, list = false }: { s: Shot; mobile: boolean; list?: boolean }) {
  return (
    <figure
      className={
        "m-0 flex-none overflow-hidden rounded-2xl bg-[#2D2E33] shadow-[0_10px_26px_rgba(25,50,49,0.12)] md:rounded-[20px] " +
        (list ? "w-full max-w-[480px] md:w-[400px]" : mobile ? "w-[84vw] max-w-[360px] snap-start" : "w-[400px]")
      }
    >
      <img
        src={s.src}
        alt={s.alt}
        width={s.w}
        height={s.h}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
    </figure>
  );
}

// Google rating plus real review screenshots, placed just above the FAQ.
// One row: swipe on mobile, slow ticker on desktop (paused on hover,
// still for reduced motion), the same pattern as the stories section.
// list (used by /assessment) shows every card at once instead, with no
// movement: one after another on phones, side by side and wrapping (three to
// a row on wide screens) from tablets up, followed by any extra cards that
// page passes. /care-plans uses neither.
export function CareGoogleReviews({ list = false, extra = [] }: { list?: boolean; extra?: Shot[] } = {}) {
  const r = googleReviews;
  return (
    <section
      id="reviews"
      aria-label={r.label}
      className="overflow-hidden bg-[#F9F7F2] pt-11 md:pt-[90px]"
    >
      <div className="mx-auto max-w-[1360px] px-4 md:flex md:items-end md:justify-between md:gap-8 md:px-7">
        <div>
          <h2 className="mb-[7px] text-[25px] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#1C2B22] md:mb-2 md:text-[clamp(26px,3.4vw,46px)]">
            {r.titleA}{" "}
            <span className="font-serif-accent italic text-[#2D5A4E]">{r.titleB}</span>
          </h2>
          <p className="text-[14.5px] text-[rgba(28,43,34,0.6)] md:text-[16.5px]">{r.sub}</p>
        </div>

        <a
          href={r.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-fit flex-none items-center gap-3 rounded-full border border-[rgba(28,43,34,0.1)] bg-white px-5 py-2.5 shadow-[0_8px_22px_rgba(25,50,49,0.06)] transition-colors hover:border-[rgba(45,90,78,0.4)] md:mt-0 md:px-6 md:py-3"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-2 3.2-4.9 3.2-7.9z" fill="#4285F4" />
            <path d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.7c-1 .7-2.3 1-3.6 1-2.8 0-5.1-1.9-6-4.4H2.3v2.8A11 11 0 0 0 12 23z" fill="#34A853" />
            <path d="M6 14.3a6.6 6.6 0 0 1 0-4.2V7.3H2.3a11 11 0 0 0 0 9.8L6 14.3z" fill="#FBBC05" />
            <path d="M12 5.4c1.6 0 3 .5 4.1 1.6l3.1-3.1A11 11 0 0 0 12 1 11 11 0 0 0 2.3 7.3L6 10.1c.9-2.5 3.2-4.4 6-4.4z" fill="#EA4335" />
          </svg>
          <span className="text-[28px] font-extrabold leading-none tracking-[-0.03em] text-[#1C2B22] md:text-[32px]">
            {r.rating}
          </span>
          <span className="flex flex-col">
            <span className="text-[16px] leading-none tracking-[0.04em] text-[#FBBC05] md:text-[18px]" aria-hidden="true">
              {"\u2605\u2605\u2605\u2605\u2605"}
            </span>
            <span className="mt-1 text-[12.5px] font-semibold text-[rgba(28,43,34,0.65)] underline decoration-[rgba(28,43,34,0.25)] underline-offset-2 md:text-[13.5px]">
              {r.countLabel}
            </span>
          </span>
          <span className="sr-only">{r.srLabel}</span>
        </a>
      </div>

      {list ? (
        /* Every card at once: stacked on phones, wrapping rows from tablets up */
        <div className="mx-auto mt-6 flex max-w-[1360px] flex-col items-center gap-3.5 px-4 md:mt-9 md:flex-row md:flex-wrap md:items-start md:justify-center md:gap-5 md:px-7">
          {[...r.shots, ...extra].map((s) => (
            <ReviewCard key={s.src} s={s} mobile={false} list />
          ))}
        </div>
      ) : (
        <>
          {/* Mobile: manual snap swipe */}
          <div
            className={
              "mt-6 flex snap-x snap-mandatory items-stretch gap-3.5 overflow-x-auto px-4 md:hidden " + styles.noScrollbar
            }
          >
            {r.shots.map((s) => (
              <ReviewCard key={s.src} s={s} mobile />
            ))}
          </div>

          {/* Desktop: one-line ticker, paused on hover */}
          <div
            className={"mt-9 hidden w-max items-stretch gap-5 md:flex " + styles.ticker}
            style={{ "--ticker-dur": "50s" } as React.CSSProperties}
          >
            {[...r.shots, ...r.shots].map((s, i) => (
              <ReviewCard key={s.src + i} s={s} mobile={false} />
            ))}
          </div>
        </>
      )}

      <p className="mx-auto mt-4 max-w-[900px] px-4 text-center text-[11.5px] leading-relaxed text-[rgba(28,43,34,0.55)] md:mt-5 md:text-[13px]">
        {r.note}
      </p>
    </section>
  );
}
