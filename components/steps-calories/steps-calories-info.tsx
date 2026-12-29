/**
 * The explanation under the calculator on /steps-calories-calculator.
 * Figures use the same estimate as the calculator (0.5 kcal per kg per
 * 1,000 steps at average pace, ~3 METs) - change both together.
 */

const STEPS_TABLE = [
  { label: "1,000 steps", values: "30 · 35 · 40" },
  { label: "2,000 steps", values: "60 · 70 · 80" },
  { label: "3,000 steps", values: "90 · 105 · 120" },
  { label: "5,000 steps", values: "150 · 175 · 200" },
  { label: "7,500 steps", values: "225 · 265 · 300" },
  { label: "10,000 steps", values: "300 · 350 · 400" },
  { label: "12,500 steps", values: "375 · 440 · 500" },
  { label: "15,000 steps", values: "450 · 525 · 600" },
];

export default function StepsCaloriesInfo() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            How many calories do 10,000 steps burn?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            It depends almost entirely on how much you weigh. Walking is your body
            moving its own weight across the ground, so a heavier body does more
            work per step. Pace and hills matter too, but body weight is the big
            lever.
          </p>
          <p className="mt-4 text-[#1F302B] text-lg leading-relaxed font-bold">
            Straight answer: a 70 kg adult burns roughly 350 kcal in 10,000 steps at
            an average pace. At 60 kg it is about 300 kcal, at 80 kg about 400 -
            roughly 0.5 kcal per kilo of body weight for every 1,000 steps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                How the estimate works
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">Average-pace walking costs about 3 METs - three times your resting burn. At a typical 100 steps a minute, that works out to about 0.5 kcal per kg per 1,000 steps, which is the number this page uses.</li>
                <li className="pl-2">A brisk pace adds roughly 10 per cent; a slow stroll takes about 10 per cent off. Hills and stairs add more.</li>
                <li className="pl-2">It is an estimate, not a measurement. Fitness trackers disagree with each other for the same reason - treat all of these numbers as a sensible middle.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                Steps, distance and weight loss
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">10,000 steps is roughly 7 to 8 km for most adults - about an hour and a half of walking spread over the day.</li>
                <li className="pl-2">A kilogram of body fat holds about 7,700 kcal. At 70 kg, 10,000 daily steps on paper add up to a kilo in about three weeks - in practice bodies adapt and appetites follow, so the scale moves slower.</li>
                <li className="pl-2">That is why steps work best alongside food, not instead of it: a few hundred kilocalories below your maintenance number, with the walking on top. Our <a href="/calorie-deficit-calculator" className="underline">calorie deficit calculator</a> gives you that number.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                What to do with the number
              </h3>
              <p className="text-[#57534E]">Use the steps you already take as the floor, not the ceiling: adding 2,000 to 3,000 steps to your current day is a more realistic target than jumping to 10,000 from nothing. Pair it with your <a href="/bmr-calculator" className="underline">daily calorie needs</a> and a protein target so the weight you lose is fat, not muscle. And if you want the honest science on step counts, we wrote it up: <a href="/blog/how-many-steps-do-you-really-need-to-stay-healthy" className="underline">how many steps do you really need?</a></p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  Calories burned by steps (60 · 70 · 80 kg)
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {STEPS_TABLE.map((r) => (
                  <div key={r.label} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{r.label}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">
                      {r.values} kcal
                    </span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  At an average pace on level ground, for 60, 70 and 80 kg body
                  weight. Your exact number: the calculator above.
                </p>
              </div>
            </div>

            {/* formula */}
            <div className="w-full bg-background rounded-2xl p-6 mt-10">
              <h3 className="font-bold text-[#1F302B] text-base mb-6">Formula:</h3>
              <p className="font-serif text-base text-[#1F302B] mb-8">
                <span className="font-bold tracking-tight">Calories</span> &asymp; 0.0005 {"×"} weight (kg) {"×"} steps
              </p>
              <div className="text-[#1F302B] text-base font-light border-t border-[#1F302B]/10 pt-8">
                <span className="font-medium mr-2">Example:</span>
                70 kg and 10,000 steps,
                <p className="font-serif mt-1">
                  0.0005 {"×"} 70 {"×"} 10,000 = <strong>350 kcal</strong>
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          Sources: Ainsworth B and others, Compendium of Physical Activities
          (walking at an average pace &asymp; 3 METs). Tudor-Locke C and others on
          steps-per-minute cadence. This page is general information, not medical
          advice.
        </p>

      </div>
    </section>
  );
}
