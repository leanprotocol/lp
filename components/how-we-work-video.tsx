import * as C from "@/content/home-v2"
import "./how-we-work-video.css"

/**
 * Home page, just before pricing (since 19 Dec 2026): the 45 s explainer
 * video on how the Lean Protocol works, in the same gold-framed box as the
 * protocol flowchart, with the same price tag hanging from its corner.
 *
 * The heading sits inside the box, beside the tag, so the tag never covers
 * the video at any screen size. preload="metadata" fetches only the poster
 * and length until someone presses play.
 *
 * Copy and file paths: content/home-v2.ts (howWeWork). The tag shows
 * protocolFlow.priceTag, so the two tags on the page always agree.
 * Styles: components/how-we-work-video.css.
 */
export function HowWeWorkVideo() {
  const V = C.howWeWork
  const tagPrice = `\u20B9${C.protocolFlow.priceTag.toLocaleString("en-IN")}`

  return (
    <section id={V.id} className="bg-lp-bg px-4 pb-[clamp(16px,3vw,36px)] pt-[clamp(56px,8vw,100px)]">
      <div className="mx-auto max-w-[1080px]">
        <div className="hw-shell">
          <i className="hw-cn hw-tl" />
          <i className="hw-cn hw-bl" />
          <i className="hw-cn hw-br" />
          <span className="hw-eyelet" aria-hidden="true" />
          <div className="hw-tag" role="img" aria-label={`Price: ${tagPrice}`}>
            <svg viewBox="0 0 110 164">
              <defs>
                <linearGradient id="hw-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#DECB97" />
                  <stop offset=".5" stopColor="#C9A84C" />
                  <stop offset="1" stopColor="#A69047" />
                </linearGradient>
                <linearGradient id="hw-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#F9F7F2" />
                  <stop offset=".5" stopColor="#C9A84C" />
                  <stop offset="1" stopColor="#837941" />
                </linearGradient>
                <linearGradient id="hw-gleam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#F9F7F2" stopOpacity="0" />
                  <stop offset=".5" stopColor="#F9F7F2" stopOpacity=".55" />
                  <stop offset="1" stopColor="#F9F7F2" stopOpacity="0" />
                </linearGradient>
                <clipPath id="hw-tagclip">
                  <path d="M30 40 H80 L106 66 V152 Q106 160 98 160 H12 Q4 160 4 152 V66 Z" />
                </clipPath>
              </defs>
              <path d="M55 1 C49 17 47 36 55 56" fill="none" stroke="#F9F7F2" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M55 1 C61 15 63 38 55 56" fill="none" stroke="#A8BEB7" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M30 40 H80 L106 66 V152 Q106 160 98 160 H12 Q4 160 4 152 V66 Z" fill="url(#hw-gold)" />
              <g clipPath="url(#hw-tagclip)">
                <rect className="hw-shine" x="10" y="20" width="44" height="170" fill="url(#hw-gleam)" style={{ transformBox: "view-box" }} />
              </g>
              <path d="M32.5 46 H77.5 L100 68 V150 Q100 154 96 154 H14 Q10 154 10 150 V68 Z" fill="none" stroke="#193231" strokeOpacity=".45" strokeWidth="1.2" strokeDasharray="3.5 3" />
              <circle cx="55" cy="58" r="10" fill="none" stroke="url(#hw-ring)" strokeWidth="3.4" />
              <circle cx="55" cy="58" r="6.8" fill="#193231" />
              <text x="55" y="114" textAnchor="middle" fontWeight="800" fontSize="27" letterSpacing="-.6" fill="#F9F7F2" fillOpacity=".45">
                {tagPrice}
              </text>
              <text x="55" y="113" textAnchor="middle" fontWeight="800" fontSize="27" letterSpacing="-.6" fill="#193231">
                {tagPrice}
              </text>
              <line x1="26" y1="128" x2="84" y2="128" stroke="#193231" strokeOpacity=".5" strokeWidth="1.3" />
            </svg>
          </div>

          <div className="hw-head">
            <h2 className="m-0 font-extrabold leading-[1.08] tracking-[-0.03em] text-lp-bg" style={{ fontSize: "clamp(26px,3.6vw,48px)" }}>
              {V.headingLead}{" "}
              <span className="font-serif italic tracking-normal text-lp-gold">{V.headingAccent}</span>
            </h2>
          </div>

          <video
            className="hw-video"
            src={V.videoSrc}
            poster={V.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={V.videoLabel}
          />
        </div>
      </div>
    </section>
  )
}
