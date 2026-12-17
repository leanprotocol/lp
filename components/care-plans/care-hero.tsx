"use client";

// components/care-plans/care-hero.tsx
// Plan selector for /care-plans. Same visual language as
// components/campaign/plans-hero.tsx, deliberately duplicated rather than
// shared (ARCHITECTURE.md s11: campaigns must not be able to break each other).
//
// Four tiles: Lean Start (3 months), Lean Pro (6 months), the Weight Loss
// Assessment and the Doctor Consultation. Prices come from /api/plans
// (medicationType CARE_PLAN) via props; content/care-plans.ts only holds a
// display fallback. Every tile buys through Razorpay with the DB plan id, so
// the CTA stays disabled until that id exists.
//
// Posters render as plain <img width:100%;height:auto> for the same reason as
// plans-hero.tsx: a next/image fill inside an auto grid track sizes the page
// to the file's intrinsic width on mobile. The care-plan posters are
// landscape, so they are shown whole, never cropped.

import { useEffect, useMemo, useState } from "react";
import {
  hero,
  tiles as tileContent,
  terms,
  legalLinks,
  disclaimer,
  DEFAULT_TILE,
  careKeyOf,
  type CareKey,
} from "@/content/care-plans";
import styles from "@/components/campaign/campaign.module.css";

export type DbPlan = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number | null;
  durationDays: number;
};

export type CareSelection = {
  key: CareKey;
  label: string;
  price: string;
  planId: string | null;
};

const inr = (n: number) => "\u20B9" + Math.round(n).toLocaleString("en-IN");

interface CareHeroProps {
  dbPlans: DbPlan[];
  plansLoading: boolean;
  onBuyNow: (planId: string) => void;
  isCheckoutLoading: boolean;
  onSelectedChange?: (sel: CareSelection) => void;
}

export function CareHero({
  dbPlans,
  plansLoading,
  onBuyNow,
  isCheckoutLoading,
  onSelectedChange,
}: CareHeroProps) {
  const [sel, setSel] = useState<CareKey>(DEFAULT_TILE);
  const [lightbox, setLightbox] = useState<string | null>(null);

  const byKey = useMemo(() => {
    const m = new Map<CareKey, DbPlan>();
    for (const p of dbPlans) {
      const k = careKeyOf(p);
      if (!m.has(k)) m.set(k, p);
    }
    return m;
  }, [dbPlans]);

  const tiles = tileContent.map((t) => {
    const p = byKey.get(t.key);
    // MRP: shown struck through only when the admin has set an original
    // price above the selling price (Admin > Plans > Care Plans).
    const hasMrp = !!p && !!p.originalPrice && p.originalPrice > p.price;
    return {
      ...t,
      price: inr(p ? p.price : t.fallbackPrice),
      was: hasMrp ? inr(p!.originalPrice as number) : null,
      off: hasMrp
        ? Math.round((1 - p!.price / (p!.originalPrice as number)) * 100) + "%"
        : null,
      planId: p?.id ?? null,
    };
  });

  const selTile = tiles.find((t) => t.key === sel) || tiles[0];

  useEffect(() => {
    if (onSelectedChange)
      onSelectedChange({
        key: selTile.key,
        label: selTile.label,
        price: selTile.price,
        planId: selTile.planId,
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selTile.key, selTile.price, selTile.planId]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const ctaLabel = isCheckoutLoading
    ? "Opening checkout\u2026"
    : sel === "assess"
      ? "Book assessment"
      : sel === "consult"
        ? "Book consultation"
        : "Get started now";

  return (
    <section
      id="plans"
      className="overflow-x-hidden bg-[#F9F7F2] px-4 pb-10 pt-[26px] md:px-7 md:pb-[90px] md:pt-[52px]"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Head */}
        <div className="md:flex md:items-end md:justify-between md:gap-8 md:border-b md:border-[rgba(28,43,34,0.12)] md:pb-[26px]">
          <div className="min-w-0 md:flex-1">
            <div className="mb-2.5 text-[11px] font-extrabold tracking-[0.15em] text-[#2D5A4E] md:mb-3.5 md:text-[12.5px] md:font-bold md:tracking-[0.16em]">
              {hero.kicker}
            </div>
            <h1 className="mb-[18px] max-w-[24ch] text-[30px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1C2B22] md:mb-0 md:text-[clamp(30px,4.2vw,60px)] md:leading-[1.02] md:tracking-[-0.035em]">
              {hero.title}
            </h1>
          </div>
          <div
            key={"sel-" + sel + selTile.price}
            className={
              "hidden flex-col items-end gap-2 md:flex " + styles.swap
            }
          >
            <div className="flex items-center gap-3">
              <span className="text-[15px] font-semibold text-[rgba(28,43,34,0.6)]">
                {selTile.label}
              </span>
              <span className="rounded-full bg-[#C9A84C] px-3 py-1 text-[12px] font-extrabold tracking-[0.05em] text-[#0E0E0F]">
                {selTile.tag}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline justify-end gap-3 whitespace-nowrap">
              <span className="text-[clamp(30px,3.2vw,52px)] font-extrabold leading-none tracking-[-0.03em] text-[#2D5A4E]">
                {plansLoading ? "\u00A0" : selTile.price}
              </span>
              {!plansLoading && selTile.was && (
                <span className="text-[18px] text-[rgba(28,43,34,0.4)] line-through">
                  {selTile.was}
                </span>
              )}
              {!plansLoading && selTile.off && (
                <span className="rounded-full bg-[#C9A84C] px-3.5 py-1.5 text-[12.5px] font-extrabold tracking-[0.05em] text-[#0E0E0F]">
                  {selTile.off} OFF
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="mt-5 grid w-full grid-cols-1 items-start gap-0 md:mt-[30px] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-[clamp(24px,3.4vw,54px)]">
          {/* Tiles */}
          <div className="order-2 mt-[26px] flex min-w-0 flex-col gap-[11px] md:order-1 md:mt-0 md:gap-4">
            {tiles.map((p) => {
              const on = sel === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSel(p.key)}
                  className={
                    "relative flex w-full min-w-0 items-center gap-3.5 rounded-[18px] px-4 py-[18px] text-left transition-all md:gap-5 md:rounded-[22px] md:px-8 md:py-[28px] md:hover:translate-x-[5px] " +
                    (on
                      ? "border-[1.5px] border-[#C9A84C] bg-gradient-to-br from-[#22453c] to-[#12241f] shadow-[0_18px_44px_rgba(25,50,49,0.26)] md:shadow-[0_26px_60px_rgba(25,50,49,0.28)]"
                      : "border border-[rgba(28,43,34,0.14)] bg-white shadow-[0_8px_22px_rgba(25,50,49,0.06)] md:shadow-[0_12px_32px_rgba(25,50,49,0.08)]")
                  }
                >
                  <div
                    className={
                      "h-5 w-5 flex-none rounded-full border-2 transition-all md:h-6 md:w-6 " +
                      (on
                        ? "border-[#C8D9A7] bg-[#C8D9A7]"
                        : "border-[rgba(28,43,34,0.28)] bg-transparent")
                    }
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-[7px] md:gap-2.5">
                      <div
                        className={
                          "text-[17.5px] font-extrabold tracking-[-0.02em] md:text-[22px] " +
                          (on ? "text-[#F9F7F2]" : "text-[#1C2B22]")
                        }
                      >
                        {p.duration}
                      </div>
                      {p.badge && (
                        <span className="whitespace-nowrap rounded-full bg-[#C9A84C] px-2 py-[3px] text-[9.5px] font-extrabold tracking-[0.05em] text-[#0E0E0F] md:px-2.5 md:py-1 md:text-[10.5px] md:tracking-[0.06em]">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <div
                      className={
                        "mt-[3px] text-[12.5px] font-semibold md:mt-1 md:text-[14.5px] " +
                        (on
                          ? "text-[rgba(168,190,183,0.85)]"
                          : "text-[rgba(28,43,34,0.55)]")
                      }
                    >
                      {p.name}
                    </div>
                  </div>
                  <div className="flex-none text-right">
                    <div
                      className={
                        "text-[20px] font-extrabold leading-none tracking-[-0.03em] md:text-[clamp(24px,2.4vw,34px)] " +
                        (on ? "text-[#F9F7F2]" : "text-[#1C2B22]")
                      }
                    >
                      {plansLoading ? "\u2014" : p.price}
                    </div>
                    {!plansLoading && p.was && (
                      <div
                        className={
                          "mt-1 text-[12.5px] line-through md:mt-[5px] md:text-[15px] " +
                          (on
                            ? "text-[rgba(168,190,183,0.85)]"
                            : "text-[rgba(28,43,34,0.55)]")
                        }
                      >
                        {p.was}
                      </div>
                    )}
                    <div
                      className={
                        "mt-1 text-[11.5px] md:mt-[5px] md:text-[13px] " +
                        (on
                          ? "text-[rgba(168,190,183,0.85)]"
                          : "text-[rgba(28,43,34,0.55)]")
                      }
                    >
                      {p.priceNote}
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Includes for the selected tile */}
            <div
              key={"inc-" + sel}
              className={
                "rounded-[18px] border border-[rgba(28,43,34,0.12)] bg-white px-5 py-[18px] md:rounded-[22px] md:px-6 md:py-[22px] " +
                styles.swap
              }
            >
              <div className="mb-3 text-[11px] font-extrabold tracking-[0.14em] text-[#2D5A4E] md:text-[12px]">
                {selTile.includesTitle}
              </div>
              <ul className="flex flex-col gap-2.5">
                {selTile.includes.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-3 text-[14px] leading-snug text-[#1C2B22] md:text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-px flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full bg-[#C8D9A7] text-[11px] font-extrabold text-[#193231]"
                    >
                      {"\u2713"}
                    </span>
                    <span className="min-w-0">{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop inline CTA (mobile uses the sticky bar) */}
            <button
              type="button"
              onClick={() => selTile.planId && onBuyNow(selTile.planId)}
              disabled={isCheckoutLoading || !selTile.planId}
              className="mt-2 hidden rounded-full bg-[#2D5A4E] p-[18px] text-center text-[17.5px] font-extrabold text-[#F9F7F2] shadow-[0_18px_44px_rgba(45,90,78,0.28)] transition-colors hover:bg-[#193231] disabled:cursor-not-allowed disabled:opacity-60 md:block"
            >
              {ctaLabel}
            </button>
          </div>

          {/* Poster column */}
          <div className="order-1 w-full min-w-0 md:order-2">
            <div
              className="w-full cursor-zoom-in rounded-[22px] border border-[rgba(28,43,34,0.12)] bg-white p-2 shadow-[0_18px_44px_rgba(25,50,49,0.16)] md:rounded-[26px] md:p-2.5 md:shadow-[0_26px_62px_rgba(25,50,49,0.2)]"
              onClick={() => setLightbox(selTile.poster)}
              role="button"
              aria-label={"Open " + selTile.posterCaption + " full size"}
            >
              <div className="overflow-hidden rounded-[15px] bg-[#F7F5EF] md:rounded-[18px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={selTile.poster}
                  src={selTile.poster}
                  alt={selTile.posterCaption}
                  className={"block h-auto w-full " + styles.swap}
                />
              </div>
            </div>
            <div className="mt-3 flex w-full items-center justify-between gap-3">
              <div className="min-w-0 truncate text-[15px] font-extrabold tracking-[-0.02em] text-[#1C2B22] md:text-[16px]">
                {selTile.posterCaption}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(selTile.poster)}
                className="flex-none text-[13px] font-extrabold text-[#2D5A4E] md:text-[13.5px] md:font-bold"
              >
                Full size {"\u2197"}
              </button>
            </div>
          </div>
        </div>

        {/* Terms + disclaimer */}
        <div className="mt-[26px] border-t border-[rgba(28,43,34,0.12)] pt-5 md:mt-[52px] md:grid md:grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] md:gap-[26px] md:pt-10">
          <div className="min-w-0">
            <h3 className="mb-2.5 text-[10px] font-extrabold tracking-[0.14em] text-[#2D5A4E] md:mb-4 md:text-[13px] md:font-bold">
              TERMS & CONDITIONS
            </h3>
            <div className="flex flex-col gap-[7px] md:gap-3">
              {terms.map((tm, i) => (
                <div
                  key={i}
                  className="flex min-w-0 items-start gap-2 text-[11.5px] leading-normal text-[#4A5A50] md:gap-3 md:text-[15px] md:leading-relaxed md:text-[rgba(28,43,34,0.68)]"
                >
                  <span className="flex-none font-extrabold text-[#9c7d1f] md:text-[#C9A84C]">
                    {"\u2014"}
                  </span>
                  <span className="min-w-0">
                    {tm.text}
                    {tm.link && (
                      <>
                        {" "}
                        <a
                          href={tm.link.href}
                          className="font-bold text-[#2D5A4E] underline-offset-2 hover:underline"
                        >
                          {tm.link.label}
                        </a>
                        .
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] font-bold md:mt-4 md:text-[13.5px]">
              {legalLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-[#2D5A4E] underline underline-offset-2 hover:text-[#193231]"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-3.5 min-w-0 rounded-[14px] border border-[rgba(28,43,34,0.1)] bg-white px-3.5 py-3 md:mt-0 md:rounded-[22px] md:px-7 md:py-[26px]">
            <h3 className="mb-1.5 text-[10px] font-extrabold tracking-[0.14em] text-[#2D5A4E] md:mb-3 md:text-[13px] md:font-bold">
              DISCLAIMER
            </h3>
            <p className="text-[11px] leading-normal text-[#4A5A50] md:text-[14.5px] md:leading-relaxed md:text-[rgba(28,43,34,0.65)]">
              {disclaimer}
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className={
            "fixed inset-0 z-[200] flex cursor-zoom-out items-center justify-center bg-[rgba(14,14,15,0.94)] p-4 backdrop-blur-md md:p-7 " +
            styles.swap
          }
          role="dialog"
          aria-label="Poster, full size"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightbox}
            alt="Poster full size"
            className="max-h-[88vh] max-w-[min(94vw,1100px)] rounded-[14px] object-contain shadow-[0_40px_100px_rgba(0,0,0,0.7)] md:max-h-[90vh] md:rounded-[18px]"
          />
          <button
            type="button"
            aria-label="Close"
            className="absolute right-[18px] top-4 text-[28px] font-extrabold leading-none text-[#F9F7F2] md:right-7 md:top-6"
          >
            {"\u00D7"}
          </button>
        </div>
      )}
    </section>
  );
}
