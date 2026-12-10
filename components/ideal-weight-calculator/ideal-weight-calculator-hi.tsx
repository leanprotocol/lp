"use client";

/**
 * The Hindi version of the calculator on /hi/ideal-weight-calculator.
 * Same logic and Asian-Indian BMI cut-offs (18.5 to 22.9) as
 * ideal-weight-calculator.tsx - clinical figures, change both together.
 */

import { useState } from "react";

export default function IdealWeightCalculatorHi() {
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
        <h1 className="m-0 text-[13px] font-bold tracking-[0.08em] text-[#1F302B]">
          मुफ़्त आदर्श वज़न कैलकुलेटर — भारतीय वयस्कों के लिए
        </h1>
        <a href="/ideal-weight-calculator" className="inline-block mt-3 text-sm font-bold text-[#5B746F] underline">
          Read this page in English
        </a>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          सेहतमंद वज़न एक रेंज है,
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          सिर्फ़ एक नंबर नहीं।
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* input card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="font-bold text-[#1F302B]">आपकी हाइट</span>
              <div className="flex gap-2">
                {unitBtn("cm", "cm")}
                {unitBtn("ft", "फ़ीट + इंच")}
              </div>
            </div>
            {unit === "cm" ? (
              <input
                type="number"
                inputMode="decimal"
                placeholder="हाइट cm में, जैसे 165"
                value={cm}
                onChange={(e) => setCm(e.target.value)}
                className={inputCls}
                aria-label="हाइट सेंटीमीटर में"
              />
            ) : (
              <div className="flex gap-4">
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder="फ़ीट"
                  value={ft}
                  onChange={(e) => setFt(e.target.value)}
                  className={inputCls}
                  aria-label="हाइट, फ़ीट"
                />
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder="इंच"
                  value={inch}
                  onChange={(e) => setInch(e.target.value)}
                  className={inputCls}
                  aria-label="हाइट, इंच"
                />
              </div>
            )}
            <p className="text-sm text-[#57534E] mt-6 leading-relaxed">
              यह रेंज एशियाई-भारतीय BMI कट-ऑफ़ (हेल्दी 18.5 से 22.9) पर आधारित
              है, जो वेस्टर्न कट-ऑफ़ से नीचे हैं — क्योंकि भारतीय शरीर कम वज़न पर
              भी पेट के अंदर की चर्बी जमा कर लेते हैं।
            </p>
          </div>

          {/* result card */}
          <div className="bg-[#1F302B] rounded-2xl p-6 md:p-8 text-white">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-4">
              आपकी सेहतमंद वज़न रेंज
            </span>
            {valid ? (
              <>
                <p className="font-serif text-5xl mb-6">
                  {r(lo)} &ndash; {r(hi)} किलो
                </p>
                <div className="space-y-2 text-sm text-white/80 border-t border-white/15 pt-5">
                  <p>
                    आपकी हाइट पर ओवरवेट{" "}
                    <strong className="text-white">{r(over)} किलो</strong> से शुरू
                    होता है, और ओबीस रेंज{" "}
                    <strong className="text-white">{r(obese)} किलो</strong> से।
                  </p>
                  <p>
                    मसल वाली बॉडी इस रेंज से ऊपर रहकर भी हेल्दी हो सकती है। इसके
                    साथ देखने वाला नंबर है कमर-कूल्हा अनुपात (waist-to-hip
                    ratio)।
                  </p>
                </div>
              </>
            ) : (
              <p className="text-white/70 text-lg">
                अपनी हाइट डालें और उसके लिए सेहतमंद वज़न रेंज देखें।
              </p>
            )}
          </div>
        </div>

        <p className="text-sm text-[#57534E] mt-8">
          ये कैलकुलेटर सिर्फ़ सामान्य जानकारी के लिए हैं — ये मेडिकल सलाह या
          डायग्नोसिस नहीं हैं। अपनी सेहत के बारे में किसी क्वालिफ़ाइड डॉक्टर से
          बात करें।
        </p>
      </div>
    </section>
  );
}
