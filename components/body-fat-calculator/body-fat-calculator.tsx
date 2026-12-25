"use client";

/**
 * The calculator on /body-fat-calculator.
 *
 * US Navy circumference method (Hodgdon and Beckett, Naval Health Research
 * Center, 1984): body fat is estimated from neck, waist (and for women hip)
 * circumference plus height, all in cm. Category bands are the ACE (American
 * Council on Exercise) ranges. Clinical copy - the same bands appear in
 * body-fat-info.tsx: change both together, and have a doctor confirm changes.
 */

import { useState } from "react";

type Sex = "male" | "female";

/* ACE body fat categories, percent */
const BANDS = {
  male: [
    { label: "Essential fat", to: 5 },
    { label: "Athletic", to: 13 },
    { label: "Fit", to: 17 },
    { label: "Average", to: 24 },
    { label: "High", to: 100 },
  ],
  female: [
    { label: "Essential fat", to: 13 },
    { label: "Athletic", to: 20 },
    { label: "Fit", to: 24 },
    { label: "Average", to: 31 },
    { label: "High", to: 100 },
  ],
};

export default function BodyFatCalculator() {
  const [sex, setSex] = useState<Sex>("male");
  const [height, setHeight] = useState("");
  const [neck, setNeck] = useState("");
  const [waist, setWaist] = useState("");
  const [hip, setHip] = useState("");

  const h = parseFloat(height);
  const n = parseFloat(neck);
  const w = parseFloat(waist);
  const p = parseFloat(hip);

  const haveAll =
    !isNaN(h) && h >= 120 && h <= 220 &&
    !isNaN(n) && n >= 20 && n <= 60 &&
    !isNaN(w) && w >= 40 && w <= 200 &&
    (sex === "male" || (!isNaN(p) && p >= 50 && p <= 200));

  let bf = 0;
  if (haveAll) {
    if (sex === "male") {
      bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
    } else {
      bf = 495 / (1.29579 - 0.35004 * Math.log10(w + p - n) + 0.221 * Math.log10(h)) - 450;
    }
  }
  const valid = haveAll && isFinite(bf) && bf > 2 && bf < 60;
  const band = valid ? BANDS[sex].find((b) => bf <= b.to) : undefined;

  const inputCls =
    "w-full rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-lg text-[#1F302B] outline-none focus:border-[#1F302B]";
  const sexBtn = (s: Sex, label: string) => (
    <button
      type="button"
      onClick={() => setSex(s)}
      className={
        "px-4 py-2 rounded-full text-sm font-bold transition-colors " +
        (sex === s ? "bg-[#1F302B] text-white" : "bg-[#1F302B]/5 text-[#1F302B]")
      }
    >
      {label}
    </button>
  );

  return (
    <section className="w-full bg-background py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="m-0 text-[12.5px] font-bold tracking-[0.16em] text-[#1F302B]">
          FREE BODY FAT CALCULATOR &middot; TAPE-MEASURE METHOD
        </h1>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          No machine, no calipers:
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          a tape and three measurements.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* input card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="font-bold text-[#1F302B]">Your measurements</span>
              <div className="flex gap-2">
                {sexBtn("male", "Male")}
                {sexBtn("female", "Female")}
              </div>
            </div>
            <div className="space-y-4">
              <input
                type="number"
                inputMode="decimal"
                placeholder="Height in cm, e.g. 170"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className={inputCls}
                aria-label="Height in centimetres"
              />
              <input
                type="number"
                inputMode="decimal"
                placeholder="Neck in cm, just below the Adam's apple"
                value={neck}
                onChange={(e) => setNeck(e.target.value)}
                className={inputCls}
                aria-label="Neck circumference in centimetres"
              />
              <input
                type="number"
                inputMode="decimal"
                placeholder={sex === "male" ? "Waist in cm, at the navel" : "Waist in cm, at the narrowest point"}
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                className={inputCls}
                aria-label="Waist circumference in centimetres"
              />
              {sex === "female" && (
                <input
                  type="number"
                  inputMode="decimal"
                  placeholder="Hips in cm, at the widest point"
                  value={hip}
                  onChange={(e) => setHip(e.target.value)}
                  className={inputCls}
                  aria-label="Hip circumference in centimetres"
                />
              )}
            </div>
            <p className="text-sm text-[#57534E] mt-6 leading-relaxed">
              Measure against the skin, tape level and snug but not pressing in,
              standing relaxed. This is the US Navy method: a published formula
              that estimates body fat from circumferences, usually within a few
              percent of a lab measurement.
            </p>
          </div>

          {/* result card */}
          <div className="bg-[#1F302B] rounded-2xl p-6 md:p-8 text-white">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-4">
              Your estimated body fat
            </span>
            {valid ? (
              <>
                <p className="font-serif text-5xl mb-2">
                  {bf.toFixed(1)}%
                </p>
                <p className="text-lg text-white/90 mb-6">{band ? band.label : ""}</p>
                <div className="space-y-2 text-sm text-white/80 border-t border-white/15 pt-5">
                  <p>
                    {sex === "male"
                      ? "ACE bands for men: athletic 6\u201313%, fit 14\u201317%, average 18\u201324%, high from 25%."
                      : "ACE bands for women: athletic 14\u201320%, fit 21\u201324%, average 25\u201331%, high from 32%."}
                  </p>
                  <p>
                    An estimate, not a diagnosis: the tape method is usually
                    within 3 to 4 percentage points of a DEXA scan. The trend
                    over months matters more than one reading.
                  </p>
                </div>
              </>
            ) : (
              <p className="text-white/70 text-lg">
                Enter your height, neck and waist{sex === "female" ? ", and hips" : ""} to
                see the estimate.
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
