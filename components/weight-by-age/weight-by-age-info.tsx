/**
 * The content of /weight-chart-by-age. Clinical copy: the height ranges are
 * the same Asian-Indian BMI 18.5-22.9 figures as ideal-weight-info.tsx, and
 * the age notes repeat claims already live on that page - change together.
 */

const AGES = [
  { label: "18 – 29 years", note: "Peak muscle years - anywhere in your height's range is fine" },
  { label: "30 – 39 years", note: "Metabolism dips a little; daily activity matters more than the scale" },
  { label: "40 – 49 years", note: "Muscle starts to go without training - protein and strength work" },
  { label: "50 – 59 years", note: "Hold the higher end of your range, strength twice a week" },
  { label: "60+ years", note: "Strength and balance beat the scale - plan weight with your doctor" },
];

const HEIGHTS = [
  { label: "145 cm (4 ft 9 in)", range: "39 – 48 kg" },
  { label: "150 cm (4 ft 11 in)", range: "42 – 52 kg" },
  { label: "155 cm (5 ft 1 in)", range: "44 – 55 kg" },
  { label: "160 cm (5 ft 3 in)", range: "47 – 59 kg" },
  { label: "165 cm (5 ft 5 in)", range: "50 – 62 kg" },
  { label: "170 cm (5 ft 7 in)", range: "53 – 66 kg" },
  { label: "175 cm (5 ft 9 in)", range: "57 – 70 kg" },
  { label: "180 cm (5 ft 11 in)", range: "60 – 74 kg" },
  { label: "185 cm (6 ft 1 in)", range: "63 – 78 kg" },
  { label: "190 cm (6 ft 3 in)", range: "67 – 83 kg" },
];

export default function WeightByAgeInfo() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            How much should you weigh for your age?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            It is one of the most searched weight questions in India, and the
            honest answer surprises people: after 18, a healthy weight is set by
            your height, not your age. The range that is healthy at 25 is the
            same range at 45 and at 65.
          </p>
          <p className="mt-4 text-[#1F302B] text-lg leading-relaxed font-bold">
            Straight answer: at 162 cm a healthy weight is 49 to 60 kg, at 168 cm
            it is 52 to 65 kg, and at 174 cm it is 56 to 69 kg - at any adult
            age. What changes with age is what is inside that weight: muscle or
            fat.
          </p>
          <p className="mt-4 text-sm text-[#57534E]">
            <a href="/hi/weight-chart-by-age" className="underline">यह पेज हिंदी में पढ़ें</a>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                Why the range does not move with age
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">The healthy range is worked out from height alone: height in metres, squared, times 18.5 to 22.9 - the Asian-Indian BMI cut-offs doctors use for Indian adults.</li>
                <li className="pl-2">Age is not in that formula, because the weight at which health risks rise does not move much across adulthood.</li>
                <li className="pl-2">What the formula cannot see is composition - and that is exactly what age changes.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                What does change after 40
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">From the forties onward people lose muscle unless they train, so two people at the same &quot;healthy&quot; weight can carry very different amounts of fat.</li>
                <li className="pl-2">For older adults, holding the higher end of the range with regular strength exercise is usually better than chasing the lower end.</li>
                <li className="pl-2">Protein is the other half: our <a href="/protein-calculator" className="underline">protein calculator</a> gives a daily target that protects muscle while weight changes.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                Children and teenagers
              </h3>
              <p className="text-[#57534E]">This chart is for adults. Under 18, healthy weight moves with growth, and paediatricians use growth-percentile charts instead - a single range would be wrong for most of childhood. If you are checking for someone under 18, their doctor&apos;s growth chart is the right tool.</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                What to do with the chart
              </h3>
              <p className="text-[#57534E]">Find your height&apos;s range on the right - or every single centimetre from 145 to 190, in cm and feet, on our <a href="/ideal-weight-calculator" className="underline">ideal weight calculator</a>. If you are above it, check where the weight sits with the <a href="/waist-to-hip-calculator" className="underline">waist-to-hip ratio</a>, and get your daily calorie number from the <a href="/bmr-calculator" className="underline">BMR calculator</a>. Share these numbers with a doctor before starting any weight-loss plan.</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  What changes with age (the range does not)
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {AGES.map((a) => (
                  <div key={a.label} className="p-4">
                    <span className="font-bold text-[#1F302B] text-sm block">{a.label}</span>
                    <span className="text-[#57534E] text-sm">{a.note}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#1F302B]/10 rounded-2xl bg-white mt-10">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  Healthy weight by height - every adult age
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {HEIGHTS.map((h) => (
                  <div key={h.label} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{h.label}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">
                      {h.range}
                    </span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  Asian-Indian BMI cut-offs (18.5 – 22.9). Every centimetre from
                  145 to 190 is on the{" "}
                  <a href="/ideal-weight-calculator" className="underline">
                    ideal weight calculator
                  </a>.
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          Sources: WHO expert consultation on BMI in Asian populations, The Lancet
          (2004). Indian consensus statement for the diagnosis of obesity, 2023
          update. This page is general information, not medical advice.
        </p>

      </div>
    </section>
  );
}
