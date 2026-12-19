import { googleReviews } from "@/content/care-plans";

// Google rating plus real review screenshots, placed just above the FAQ.
// The screenshots are the ones already in /public/challenge/reviews.
export function CareGoogleReviews() {
  const r = googleReviews;
  return (
    <section
      id="reviews"
      aria-label={r.label}
      className="bg-[#F9F7F2] px-4 pt-11 md:px-7 md:pt-[90px]"
    >
      <div className="mx-auto max-w-[1040px]">
        <h2 className="mb-[7px] text-[25px] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#1C2B22] md:mb-2 md:text-center md:text-[clamp(26px,3.4vw,46px)]">
          {r.titleA}{" "}
          <span className="font-serif-accent italic text-[#2D5A4E]">{r.titleB}</span>
        </h2>
        <p className="text-[14.5px] text-[rgba(28,43,34,0.6)] md:text-center md:text-[16.5px]">
          {r.sub}
        </p>

        <a
          href={r.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-5 flex w-fit items-center gap-3 rounded-full border border-[rgba(28,43,34,0.1)] bg-white px-5 py-3 shadow-[0_8px_22px_rgba(25,50,49,0.06)] transition-colors hover:border-[rgba(45,90,78,0.4)] md:mt-7 md:gap-4 md:px-7 md:py-4"
        >
          <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" className="md:h-9 md:w-9">
            <path d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-2 3.2-4.9 3.2-7.9z" fill="#4285F4" />
            <path d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.7c-1 .7-2.3 1-3.6 1-2.8 0-5.1-1.9-6-4.4H2.3v2.8A11 11 0 0 0 12 23z" fill="#34A853" />
            <path d="M6 14.3a6.6 6.6 0 0 1 0-4.2V7.3H2.3a11 11 0 0 0 0 9.8L6 14.3z" fill="#FBBC05" />
            <path d="M12 5.4c1.6 0 3 .5 4.1 1.6l3.1-3.1A11 11 0 0 0 12 1 11 11 0 0 0 2.3 7.3L6 10.1c.9-2.5 3.2-4.4 6-4.4z" fill="#EA4335" />
          </svg>
          <span className="text-[30px] font-extrabold leading-none tracking-[-0.03em] text-[#1C2B22] md:text-[38px]">
            {r.rating}
          </span>
          <span className="flex flex-col">
            <span className="text-[17px] leading-none tracking-[0.04em] text-[#FBBC05] md:text-[20px]" aria-hidden="true">
              {"\u2605\u2605\u2605\u2605\u2605"}
            </span>
            <span className="mt-1 text-[12.5px] font-semibold text-[rgba(28,43,34,0.65)] underline decoration-[rgba(28,43,34,0.25)] underline-offset-2 md:text-[14px]">
              {r.countLabel}
            </span>
          </span>
          <span className="sr-only">{r.srLabel}</span>
        </a>

        <div className="mt-7 columns-1 gap-3.5 md:mt-10 md:columns-2 md:gap-5">
          {r.shots.map((s) => (
            <figure
              key={s.src}
              className="mb-3.5 break-inside-avoid overflow-hidden rounded-2xl border border-[rgba(28,43,34,0.1)] bg-white p-2 shadow-[0_8px_22px_rgba(25,50,49,0.05)] md:mb-5 md:rounded-[20px] md:p-3"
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
          ))}
        </div>

        <p className="mt-1 text-center text-[11.5px] leading-relaxed text-[rgba(28,43,34,0.55)] md:text-[13px]">
          {r.note}
        </p>
      </div>
    </section>
  );
}
