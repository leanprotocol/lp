"use client"

import { useEffect, useState } from "react"
import * as C from "@/content/home-v2"
import { CARE_PLAN_TYPE, careKeyOf } from "@/content/care-plans"
import {
  pricingBreakdown,
  assessmentIncludes,
  assessmentBlurb,
  breakdownCopy,
} from "@/content/pricing-breakdown"

/**
 * Pricing: the medical assessment package and the two care plans (Lean Start
 * 3 months, Lean Pro 6 months). Changed 16 Dec 2026 from the GLP-1 plans.
 *
 * Prices come from /api/plans?type=CARE_PLAN - the same SubscriptionPlan rows
 * /care-plans sells - never from this file or the content files, so the
 * homepage cannot disagree with checkout when a price is edited in
 * Admin > Plans > Care Plans. Rows are matched to cards with careKeyOf
 * (duration first, then name), so renaming a plan does not break a card. The
 * doctor-consultation row is not shown. A card whose row is missing is left
 * out rather than shown with a made-up price.
 *
 * content/home-v2.ts holds presentation (tilt, featured, ribbon, titles).
 * content/pricing-breakdown.ts holds what each service costs when sourced
 * separately; the struck total is summed from those lines and the saving is
 * worked out against the live price.
 */
type DbPlan = {
  id: string
  name: string
  price: number
  durationDays?: number | null
}

type Look = {
  rot: string
  featured: boolean
  ribbon?: string
  eyebrow: string
  title: string
}

const inr = (n: number) =>
  `\u20B9${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`

export function PricingCarousel() {
  const [plans, setPlans] = useState<DbPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let live = true
    fetch(`/api/plans?type=${CARE_PLAN_TYPE}`)
      .then((r) => r.json())
      .then((d) => {
        if (live && d?.success && Array.isArray(d.plans)) setPlans(d.plans)
      })
      .catch(() => {})
      .finally(() => live && setLoading(false))
    return () => {
      live = false
    }
  }, [])

  // One card per key in the presentation map, in its order.
  const cards = Object.keys(C.pricing.presentation)
    .map((key) => ({
      key,
      plan: plans.find(
        (p) => careKeyOf({ name: p.name, durationDays: p.durationDays ?? 0 }) === key,
      ),
    }))
    .filter((c): c is { key: string; plan: DbPlan } => Boolean(c.plan))

  return (
    <section id={C.pricing.id} className="bg-lp-bg px-7 pb-[110px] pt-[60px]">
      <div className="mx-auto max-w-[1180px]">
        <h2
          className="m-0 mb-2.5 text-center font-extrabold text-lp-dark"
          style={{ fontSize: "clamp(30px,4vw,54px)" }}
        >
          Simple{" "}
          <span className="font-serif italic tracking-normal text-lp-green">
            pricing.
          </span>
        </h2>
        <p className="m-0 mb-11 text-center text-[17px] text-lp-dark/60">
          {C.pricing.sub}
        </p>

        {loading ? (
          <div className="grid gap-[26px] [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-[560px] animate-pulse rounded-[28px] border border-lp-green/10 bg-white/60"
              />
            ))}
          </div>
        ) : cards.length === 0 ? (
          <p className="text-center text-lp-dark/60">
            Plans are being updated. Please check back shortly.
          </p>
        ) : (
          <div className="grid items-start gap-[26px] [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
            {cards.map(({ key, plan: p }) => {
              const look = C.pricing.presentation[key] as Look
              const bd = pricingBreakdown[key]
              // Self-sourced total is summed from the lines, never typed.
              const retail = bd
                ? bd.lines.reduce((s, l) => s + l.unit * l.qty, 0)
                : null
              if (
                process.env.NODE_ENV !== "production" &&
                bd &&
                retail !== bd.expectedTotal
              ) {
                // eslint-disable-next-line no-console
                console.warn(
                  `[pricing] ${key}: lines sum to ${retail}, expectedTotal says ${bd.expectedTotal}`,
                )
              }
              const savePct =
                retail && retail > p.price
                  ? Math.round((1 - p.price / retail) * 100)
                  : 0
              const fg = look.featured ? "#F9F7F2" : "#1C2B22"
              const muted = look.featured ? "#A8BEB7" : "#6B7873"
              const accent = look.featured ? "#C8D9A7" : "#2D5A4E"
              const body = look.featured ? "#D8E3D4" : "#4A5751"
              const hair = look.featured
                ? "1px solid rgba(200,217,167,.18)"
                : "1px solid rgba(25,50,49,.1)"
              const tick = (
                <span aria-hidden className="mr-2 font-extrabold" style={{ color: accent }}>
                  {"\u2713"}
                </span>
              )
              return (
                <div
                  key={p.id}
                  className="gw-plan relative flex flex-col rounded-[24px] p-6 sm:rounded-[28px] sm:p-[clamp(24px,2.4vw,32px)]"
                  style={{
                    ["--rot" as any]: look.rot,
                    background: look.featured ? "#193231" : "#FFFFFF",
                    border: look.featured
                      ? "1px solid rgba(200,217,167,.3)"
                      : "1px solid rgba(25,50,49,.1)",
                    boxShadow: look.featured
                      ? "0 34px 80px rgba(25,50,49,.3)"
                      : "0 16px 40px rgba(25,50,49,.1)",
                    zIndex: look.featured ? 2 : 1,
                  }}
                >
                  {look.ribbon && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-[11.5px] font-extrabold tracking-[0.1em] text-lp-dark">
                      {look.ribbon.toUpperCase()}
                    </div>
                  )}
                  <div
                    className="text-[13px] font-bold tracking-[0.12em]"
                    style={{ color: accent }}
                  >
                    {look.eyebrow}
                  </div>
                  <div
                    className="mt-1.5 text-[22px] font-extrabold leading-tight"
                    style={{ color: fg }}
                  >
                    {look.title}
                  </div>
                  {!bd && (
                    <p className="m-0 mt-2.5 text-[14.5px] leading-relaxed" style={{ color: muted }}>
                      {assessmentBlurb}
                    </p>
                  )}

                  <div
                    className="mt-6 text-[12px] font-bold uppercase tracking-[0.1em]"
                    style={{ color: muted }}
                  >
                    {bd ? breakdownCopy.includedHeading : breakdownCopy.assessHeading}
                  </div>
                  <ul className="mt-3 grid list-none gap-0 p-0">
                    {bd
                      ? bd.lines.map((l) => (
                          <li
                            key={l.label}
                            className="flex items-baseline justify-between gap-3 py-2.5"
                            style={{ borderBottom: hair }}
                          >
                            <span className="min-w-0 text-[14.5px] leading-snug" style={{ color: body }}>
                              {tick}
                              {l.label}
                              {l.qtyLabel ? (
                                <span className="ml-1.5 whitespace-nowrap text-[12.5px]" style={{ color: muted }}>
                                  {l.qtyLabel}
                                </span>
                              ) : l.qty > 1 ? (
                                <span className="ml-1.5 whitespace-nowrap text-[12.5px]" style={{ color: muted }}>
                                  {l.qty}
                                  {"\u00D7"}
                                  {inr(l.unit)}
                                </span>
                              ) : null}
                              {l.detail && (
                                <span className="ml-1.5 text-[12.5px] italic" style={{ color: muted }}>
                                  {l.detail}
                                </span>
                              )}
                            </span>
                            <span
                              className="flex-none text-[14.5px] font-bold tabular-nums"
                              style={{ color: look.featured ? "#D8E3D4" : "#2D3A34" }}
                            >
                              {inr(l.unit * l.qty)}
                            </span>
                          </li>
                        ))
                      : assessmentIncludes.map((label, i) => (
                          <li
                            key={label}
                            className="py-2.5 text-[14.5px] leading-snug"
                            style={{
                              borderBottom: i < assessmentIncludes.length - 1 ? hair : undefined,
                              color: body,
                            }}
                          >
                            {tick}
                            {label}
                          </li>
                        ))}
                    {retail !== null && (
                      <li className="flex items-baseline justify-between gap-3 pt-3">
                        <span className="text-[14px]" style={{ color: muted }}>
                          {breakdownCopy.totalLabel}
                        </span>
                        <span
                          className="flex-none text-[15px] tabular-nums line-through"
                          style={{ color: muted }}
                        >
                          {inr(retail)}
                        </span>
                      </li>
                    )}
                  </ul>

                  <div>
                    <div
                      className="mt-5 flex items-end justify-between gap-3 pt-5"
                      style={{ borderTop: hair }}
                    >
                      {bd ? (
                        /* Care plans: the selling price is not shown here
                           (decided 16 Dec 2026). The teaser and the saving
                           send people to /care-plans, where it is. */
                        <div
                          className="text-[16px] font-bold leading-snug"
                          style={{ color: accent }}
                        >
                          {breakdownCopy.teaser}
                        </div>
                      ) : (
                        <div>
                          <div
                            className="text-[12px] font-bold uppercase tracking-[0.1em]"
                            style={{ color: muted }}
                          >
                            {breakdownCopy.youPay}
                          </div>
                          <div
                            className="mt-1 text-[36px] font-extrabold leading-none tracking-[-0.04em] tabular-nums"
                            style={{ color: fg }}
                          >
                            {inr(p.price)}
                          </div>
                        </div>
                      )}
                      {savePct > 0 && (
                        <span className="mb-1 flex-none whitespace-nowrap rounded-full bg-lp-gold px-3 py-1.5 text-[12px] font-extrabold tracking-[0.06em] text-lp-dark">
                          {`${breakdownCopy.savePrefix} ${savePct}%`.toUpperCase()}
                        </span>
                      )}
                    </div>

                    {key === "pro" && (
                      <div
                        className="mt-4 flex gap-2.5 rounded-2xl px-3.5 py-3"
                        style={{
                          background: look.featured ? "rgba(200,217,167,.1)" : "#EEF2E4",
                          border: look.featured
                            ? "1px solid rgba(200,217,167,.28)"
                            : "1px solid rgba(45,90,78,.15)",
                        }}
                      >
                        <svg
                          aria-hidden
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={accent}
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mt-px flex-none"
                        >
                          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                          <path d="M9 12l2 2 4-4" />
                        </svg>
                        <div className="text-[13.5px] leading-snug" style={{ color: body }}>
                          <b className="font-extrabold" style={{ color: fg }}>
                            {breakdownCopy.guarantee}
                          </b>
                          <br />
                          {breakdownCopy.guaranteeNote}{" "}
                          <a
                            href={breakdownCopy.guaranteeLink.href}
                            className="font-bold underline underline-offset-2"
                            style={{ color: accent }}
                          >
                            {breakdownCopy.guaranteeLink.label}
                          </a>
                        </div>
                      </div>
                    )}

                    <a
                      href={C.pricing.href}
                      className="mt-6 block rounded-full px-6 py-4 text-center text-[16.5px] font-extrabold transition-colors"
                      style={{
                        background: look.featured ? "#C8D9A7" : "#193231",
                        color: look.featured ? "#193231" : "#F9F7F2",
                      }}
                    >
                      {breakdownCopy.cta}
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <p className="m-0 mt-8 text-center text-[11.5px] text-lp-dark/50">
          {C.pricing.note}
        </p>
      </div>

      <style jsx>{`
        /* Flat when stacked; the tilt only makes sense in a row. */
        .gw-plan {
          transform: none;
          transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        @media (min-width: 768px) {
          .gw-plan {
            transform: rotate(var(--rot, 0deg));
          }
        }
        .gw-plan:hover {
          transform: rotate(0deg) translateY(-8px) !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .gw-plan {
            transform: none !important;
            transition: none;
          }
        }
      `}</style>
    </section>
  )
}
