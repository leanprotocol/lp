"use client";

/**
 * The calculator on /steps-calories-calculator.
 *
 * Estimate: kcal = steps x 0.0005 x body weight (kg) x pace factor.
 * That is 0.5 kcal per kg per 1,000 steps at an average pace - consistent
 * with walking at ~3 METs (Compendium of Physical Activities) for an adult
 * taking ~100 steps a minute. An estimate, not a measurement.
 */

import { useState } from "react";

const PACES = [
  { label: "Easy stroll", mult: 0.9 },
  { label: "Average pace", mult: 1.0 },
  { label: "Brisk walk", mult: 1.1 },
];

export default function StepsCaloriesCalculator() {
  const [weightKg, setWeightKg] = useState("");
  const [steps, setSteps] = useState("10000");
  const [pace, setPace] = useState(1);

  const w = parseFloat(weightKg);
  const s = parseFloat(steps);
  const valid = !isNaN(w) && w >= 30 && w <= 250 && !isNaN(s) && s >= 100 && s <= 100000;

  const kcal = valid ? Math.round((s * 0.0005 * w * PACES[pace].mult) / 5) * 5 : 0;
  const km = valid ? Math.round(s * 0.000762 * 10) / 10 : 0;

  const inputCls =
    "w-full rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-lg text-[#1F302B] outline-none focus:border-[#1F302B]";

  return (
    <section className="w-full bg-background py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="m-0 text-[12.5px] font-bold tracking-[0.16em] text-[#1F302B]">
          FREE STEPS TO CALORIES CALCULATOR &middot; KCAL BURNED WALKING
        </h1>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          What your steps are worth,
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          in honest kilocalories.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* input card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8">
            <span className="font-bold text-[#1F302B] block mb-6">Your walk</span>
            <div className="space-y-4">
              <input
                type="number"
                inputMode="decimal"
                placeholder="Weight in kg, e.g. 70"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className={inputCls}
                aria-label="Weight in kilograms"
              />
              <input
                type="number"
                inputMode="numeric"
                placeholder="Steps, e.g. 10000"
                value={steps}
                onChange={(e) => setSteps(e.target.value)}
                className={inputCls}
                aria-label="Number of steps"
              />
              <select
                value={pace}
                onChange={(e) => setPace(parseInt(e.target.value, 10))}
                className={inputCls}
                aria-label="Walking pace"
              >
                {PACES.map((p, i) => (
                  <option key={p.label} value={i}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* result card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8">
            <span className="font-bold text-[#1F302B] block mb-6">Your estimate</span>
            {valid ? (
              <div className="space-y-5">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#5B746F] mb-1">
                    Calories burned
                  </span>
                  <p className="font-serif text-5xl text-[#1F302B]">
                    ~{kcal.toLocaleString("en-IN")} <span className="text-2xl">kcal</span>
                  </p>
                </div>
                <div className="border-t border-[#1F302B]/10 pt-5 text-[#57534E] space-y-2 text-sm">
                  <p>
                    That is roughly <strong className="text-[#1F302B]">{km} km</strong> of walking
                    for an average stride.
                  </p>
                  <p>
                    For scale: a kilogram of body fat holds about 7,700 kcal, so steps work best
                    alongside what you eat, not instead of it. Our{" "}
                    <a href="/calorie-deficit-calculator" className="underline">
                      calorie deficit calculator
                    </a>{" "}
                    puts the two together.
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-[#57534E]">
                Enter your weight and steps - the estimate appears here. This is an estimate for
                level-ground walking, not a measurement.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
