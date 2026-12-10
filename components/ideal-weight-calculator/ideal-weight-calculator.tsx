"use client";

/**
 * The calculator on /ideal-weight-calculator.
 *
 * "Ideal weight" here is the healthy-weight RANGE for the person's height using
 * the Asian-Indian BMI cut-offs (healthy 18.5 to 22.9, overweight from 23,
 * obese from 25) - the same thresholds as /bmi-calculator (content/tools.ts).
 * Clinical copy: change both places together.
 */

import { useState } from "react";

export default function IdealWeightCalculator() {
  const [unit, setUnit] = useState<"cm" | "ft">("cm");
  const [cm, setCm] = useState("");
  const [ft, setFt] = useState("");
  const [inch, setInch] = useState("");

  const heightCm =
    unit === "cm"
      ? parseFloat(cm)
      : (parseFloat(ft) || 0) * 30.48 + (parseFloat(inch) || 0) * 2.54;
  const valid = !isNaN(heightCm) && heightCm >= 120 && heightCm <= 220;
  const m2 = valid ? (heightCm / 100) * (heightCm / 100) : 0;
  const lo = valid ? 18.5 * m2 : 0;
  const hi = valid ? 22.9 * m2 : 0;
  const over = valid ? 23 * m2 : 0;
  const obese = valid ? 25 * m2 : 0;
  const r = (n: number) => Math.round(n);

  const inputCls =
    "w-full rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-lg text-[#1F302B] outline-none focus:border-[#1F302B]";
  const unitBtn = (u: "cm" | "ft", label: string) => (
    <button
      type="button"
      onClick={() => setUnit(u)}
      className={
        "px-4 py-2 rounded-full text-sm font-bold transition-colors " +
        (unit === u
          ? "bg-[#1F302B] text-white"
          : "bg-[#1F302B]/5 text-[#1F302B]")
      }
    >
      {label}
    </button>
  );

  return (
    <section className="w-full bg-background py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="m-0 text-[12.5px] font-bold tracking-[0.16em] text-[#1F302B]">
          FREE IDEAL WEIGHT CALCULATOR FOR INDIAN ADULTS
        </h1>
        <a href="/hi/ideal-weight-calculator" className="inline-block mt-3 text-sm font-bold text-[#5B746F] underline">यह कैलकुलेटर हिंदी में पढ़ें</a>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          A healthy weight is a range,
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          not one number.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* input card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="font-bold text-[#1F302B]">Your height</span>
              <div className="flex gap-2">
                {unitBtn("cm", "cm")}
                {unitBtn("ft", "ft + in")}
              </div>
            </div>
            {unit === "cm" ? (
              <input
                type="number"
                inputMode="decimal"
                placeholder="Height in cm, e.g. 165"
                value={cm}
                onChange={(e) => setCm(e.target.value)}
                className={inputCls}
                aria-label="Height in centimetres"
              />
            ) : (
              <div className="flex gap-4">
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder="feet"
                  value={ft}
                  onChange={(e) => setFt(e.target.value)}
                  className={inputCls}
                  aria-label="Height, feet part"
                />
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder="inches"
                  value={inch}
                  onChange={(e) => setInch(e.target.value)}
                  className={inputCls}
                  aria-label="Height, inches part"
                />
              </div>
            )}
            <p className="text-sm text-[#57534E] mt-6 leading-relaxed">
              The range uses the Asian-Indian BMI cut-offs (healthy 18.5 to
              22.9), which sit lower than the Western ones, because Indian
              bodies carry visceral fat at lower weights.
            </p>
          </div>

          {/* result card */}
          <div className="bg-[#1F302B] rounded-2xl p-6 md:p-8 text-white">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-4">
              Your healthy weight range
            </span>
            {valid ? (
              <>
                <p className="font-serif text-5xl mb-6">
                  {r(lo)} &ndash; {r(hi)} kg
                </p>
                <div className="space-y-2 text-sm text-white/80 border-t border-white/15 pt-5">
                  <p>
                    Overweight starts at <strong className="text-white">{r(over)} kg</strong> for
                    your height, and the obese range at{" "}
                    <strong className="text-white">{r(obese)} kg</strong>.
                  </p>
                  <p>
                    A muscular build can sit above the range and still be
                    healthy. The number to watch alongside this is your
                    waist-to-hip ratio.
                  </p>
                </div>
              </>
            ) : (
              <p className="text-white/70 text-lg">
                Enter your height to see the healthy weight range for it.
              </p>
            )}
          </div>
        </div>

        <p className="text-sm text-[#57534E] mt-8">
          These calculators are for general awareness only and are not medical
          advice or a diagnosis. Speak to a qualified doctor about your
          individual health.
        </p>
      </div>
    </section>
  );
}
