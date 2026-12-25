"use client";

/**
 * The calculator on /calorie-deficit-calculator.
 *
 * BMR by Mifflin-St Jeor (same formula as /bmr-calculator), times a standard
 * activity multiplier, gives maintenance calories; the tool then shows that
 * number minus a 300 and a 500 kcal gap, floored at 1,200 kcal/day for women
 * and 1,500 for men - below those floors it tells the person to work with a
 * doctor or dietitian instead. Clinical copy: the multipliers match
 * content/tools.ts (ACTIVITIES) - change both together, and have a doctor
 * confirm changes.
 */

import { useState } from "react";

type Sex = "male" | "female";

/* same multipliers as the BMR calculator (content/tools.ts) */
const ACTIVITIES = [
  { label: "Sedentary: desk job, little exercise", mult: 1.2 },
  { label: "Light: exercise 1\u20133 days a week", mult: 1.375 },
  { label: "Moderate: exercise 3\u20135 days a week", mult: 1.55 },
  { label: "Active: exercise 6\u20137 days a week", mult: 1.725 },
  { label: "Very active: hard exercise daily or a physical job", mult: 1.9 },
];

export default function CalorieDeficitCalculator() {
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [act, setAct] = useState(1);

  const a = parseFloat(age);
  const h = parseFloat(heightCm);
  const w = parseFloat(weightKg);
  const valid =
    !isNaN(a) && a >= 18 && a <= 90 &&
    !isNaN(h) && h >= 120 && h <= 220 &&
    !isNaN(w) && w >= 30 && w <= 250;

  const bmr = valid
    ? 10 * w + 6.25 * h - 5 * a + (sex === "male" ? 5 : -161)
    : 0;
  const tdee = valid ? bmr * ACTIVITIES[act].mult : 0;
  const floor = sex === "male" ? 1500 : 1200;
  const t300 = Math.max(tdee - 300, 0);
  const t500 = Math.max(tdee - 500, 0);
  const r = (n: number) => Math.round(n);
  const belowFloor = valid && t500 < floor;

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
          FREE CALORIE DEFICIT CALCULATOR &middot; DAILY TARGET IN KCAL
        </h1>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          Your maintenance calories,
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          and a sensible gap below them.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* input card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="font-bold text-[#1F302B]">About you</span>
              <div className="flex gap-2">
                {sexBtn("male", "Male")}
                {sexBtn("female", "Female")}
              </div>
            </div>
            <div className="space-y-4">
              <input
                type="number"
                inputMode="numeric"
                placeholder="Age in years, e.g. 30"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className={inputCls}
                aria-label="Age in years"
              />
              <input
                type="number"
                inputMode="decimal"
                placeholder="Height in cm, e.g. 170"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className={inputCls}
                aria-label="Height in centimetres"
              />
              <input
                type="number"
                inputMode="decimal"
                placeholder="Weight in kg, e.g. 70"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className={inputCls}
                aria-label="Weight in kilograms"
              />
              <select
                value={act}
                onChange={(e) => setAct(parseInt(e.target.value, 10))}
                className={inputCls}
                aria-label="Activity level"
              >
                {ACTIVITIES.map((o, i) => (
                  <option key={o.label} value={i}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-sm text-[#57534E] mt-6 leading-relaxed">
              Maintenance = your BMR (Mifflin-St Jeor) times your activity
              level: the calories at which your weight stays where it is.
              Eating below it is what produces weight loss.
            </p>
          </div>

          {/* result card */}
          <div className="bg-[#1F302B] rounded-2xl p-6 md:p-8 text-white">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-4">
              Your daily numbers
            </span>
            {valid ? (
              <>
                <p className="font-serif text-5xl mb-6">
                  {r(tdee)} <span className="text-2xl">kcal to maintain</span>
                </p>
                <div className="space-y-2 text-sm text-white/80 border-t border-white/15 pt-5">
                  <p>
                    A moderate gap of 300 kcal puts the day at{" "}
                    <strong className="text-white">{r(t300)} kcal</strong>; the 500 kcal gap
                    most supervised plans use puts it at{" "}
                    <strong className="text-white">{r(t500)} kcal</strong>.
                  </p>
                  {belowFloor && (
                    <p>
                      <strong className="text-white">Note:</strong> that lower target sits near or
                      below {floor} kcal a day. Targets that low should only be
                      set and supervised by a doctor or dietitian, not taken
                      from a calculator.
                    </p>
                  )}
                  <p>
                    On paper a 500 kcal daily gap works out to roughly 0.4 kg a
                    week, but real bodies adapt and results vary widely; bigger
                    cuts mostly cost muscle and rarely last.
                  </p>
                </div>
              </>
            ) : (
              <p className="text-white/70 text-lg">
                Enter your age, height, weight and activity level to see your
                maintenance calories and the targets below them.
              </p>
            )}
          </div>
        </div>

        <p className="text-sm text-[#57534E] mt-8">
          These calculators are for general awareness only and are not medical
          advice or a diagnosis. Anyone with a medical condition, on regular
          medication, pregnant or breastfeeding should set calorie targets with
          a doctor, not a calculator.
        </p>
      </div>
    </section>
  );
}
