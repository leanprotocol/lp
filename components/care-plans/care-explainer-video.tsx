"use client";

import { explainerVideo } from "@/content/care-plans";

// 45-second explainer of the care flow, shown right after the plans.
// preload="none" keeps the 7.9 MB file from loading until someone presses
// play; until then only the small poster image is fetched.
export function CareExplainerVideo() {
  return (
    <section
      aria-label={explainerVideo.label}
      className="bg-[#F9F7F2] px-4 pb-10 md:px-7 md:pb-[90px]"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="overflow-hidden rounded-[16px] bg-[#0c2827] shadow-[0_18px_50px_-24px_rgba(12,40,39,0.55)] md:rounded-[28px]">
          <video
            className="block aspect-video w-full"
            src={explainerVideo.src}
            poster={explainerVideo.poster}
            controls
            playsInline
            preload="none"
            aria-label={explainerVideo.label}
          >
            {explainerVideo.fallback}
          </video>
        </div>
        <p className="mt-3 text-center text-[11.5px] leading-relaxed text-[rgba(28,43,34,0.55)] md:mt-4 md:text-[13px]">
          {explainerVideo.note}
        </p>
      </div>
    </section>
  );
}
