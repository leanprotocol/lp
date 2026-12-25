/**
 * The explanation under the calculator on /ideal-weight-calculator.
 * Figures are the Asian-Indian BMI cut-offs used across the site
 * (content/tools.ts) - clinical copy, change both places together.
 */

/* Healthy range = BMI 18.5-22.9 for the height; overweight starts at BMI 23.
   One row per cm because people search their exact height. */
const HEIGHTS = [
  { label: "145 cm \u00B7 4 ft 9 in", range: "39 \u2013 48 kg", over: "48 kg" },
  { label: "146 cm \u00B7 4 ft 9 in", range: "39 \u2013 49 kg", over: "49 kg" },
  { label: "147 cm \u00B7 4 ft 10 in", range: "40 \u2013 49 kg", over: "50 kg" },
  { label: "148 cm \u00B7 4 ft 10 in", range: "41 \u2013 50 kg", over: "50 kg" },
  { label: "149 cm \u00B7 4 ft 11 in", range: "41 \u2013 51 kg", over: "51 kg" },
  { label: "150 cm \u00B7 4 ft 11 in", range: "42 \u2013 52 kg", over: "52 kg" },
  { label: "151 cm \u00B7 4 ft 11 in", range: "42 \u2013 52 kg", over: "52 kg" },
  { label: "152 cm \u00B7 5 ft 0 in", range: "43 \u2013 53 kg", over: "53 kg" },
  { label: "153 cm \u00B7 5 ft 0 in", range: "43 \u2013 54 kg", over: "54 kg" },
  { label: "154 cm \u00B7 5 ft 1 in", range: "44 \u2013 54 kg", over: "55 kg" },
  { label: "155 cm \u00B7 5 ft 1 in", range: "44 \u2013 55 kg", over: "55 kg" },
  { label: "156 cm \u00B7 5 ft 1 in", range: "45 \u2013 56 kg", over: "56 kg" },
  { label: "157 cm \u00B7 5 ft 2 in", range: "46 \u2013 56 kg", over: "57 kg" },
  { label: "158 cm \u00B7 5 ft 2 in", range: "46 \u2013 57 kg", over: "57 kg" },
  { label: "159 cm \u00B7 5 ft 3 in", range: "47 \u2013 58 kg", over: "58 kg" },
  { label: "160 cm \u00B7 5 ft 3 in", range: "47 \u2013 59 kg", over: "59 kg" },
  { label: "161 cm \u00B7 5 ft 3 in", range: "48 \u2013 59 kg", over: "60 kg" },
  { label: "162 cm \u00B7 5 ft 4 in", range: "49 \u2013 60 kg", over: "60 kg" },
  { label: "163 cm \u00B7 5 ft 4 in", range: "49 \u2013 61 kg", over: "61 kg" },
  { label: "164 cm \u00B7 5 ft 5 in", range: "50 \u2013 62 kg", over: "62 kg" },
  { label: "165 cm \u00B7 5 ft 5 in", range: "50 \u2013 62 kg", over: "63 kg" },
  { label: "166 cm \u00B7 5 ft 5 in", range: "51 \u2013 63 kg", over: "63 kg" },
  { label: "167 cm \u00B7 5 ft 6 in", range: "52 \u2013 64 kg", over: "64 kg" },
  { label: "168 cm \u00B7 5 ft 6 in", range: "52 \u2013 65 kg", over: "65 kg" },
  { label: "169 cm \u00B7 5 ft 7 in", range: "53 \u2013 65 kg", over: "66 kg" },
  { label: "170 cm \u00B7 5 ft 7 in", range: "53 \u2013 66 kg", over: "66 kg" },
  { label: "171 cm \u00B7 5 ft 7 in", range: "54 \u2013 67 kg", over: "67 kg" },
  { label: "172 cm \u00B7 5 ft 8 in", range: "55 \u2013 68 kg", over: "68 kg" },
  { label: "173 cm \u00B7 5 ft 8 in", range: "55 \u2013 69 kg", over: "69 kg" },
  { label: "174 cm \u00B7 5 ft 9 in", range: "56 \u2013 69 kg", over: "70 kg" },
  { label: "175 cm \u00B7 5 ft 9 in", range: "57 \u2013 70 kg", over: "70 kg" },
  { label: "176 cm \u00B7 5 ft 9 in", range: "57 \u2013 71 kg", over: "71 kg" },
  { label: "177 cm \u00B7 5 ft 10 in", range: "58 \u2013 72 kg", over: "72 kg" },
  { label: "178 cm \u00B7 5 ft 10 in", range: "59 \u2013 73 kg", over: "73 kg" },
  { label: "179 cm \u00B7 5 ft 10 in", range: "59 \u2013 73 kg", over: "74 kg" },
  { label: "180 cm \u00B7 5 ft 11 in", range: "60 \u2013 74 kg", over: "75 kg" },
  { label: "181 cm \u00B7 5 ft 11 in", range: "61 \u2013 75 kg", over: "75 kg" },
  { label: "182 cm \u00B7 6 ft 0 in", range: "61 \u2013 76 kg", over: "76 kg" },
  { label: "183 cm \u00B7 6 ft 0 in", range: "62 \u2013 77 kg", over: "77 kg" },
  { label: "184 cm \u00B7 6 ft 0 in", range: "63 \u2013 78 kg", over: "78 kg" },
  { label: "185 cm \u00B7 6 ft 1 in", range: "63 \u2013 78 kg", over: "79 kg" },
  { label: "186 cm \u00B7 6 ft 1 in", range: "64 \u2013 79 kg", over: "80 kg" },
  { label: "187 cm \u00B7 6 ft 2 in", range: "65 \u2013 80 kg", over: "80 kg" },
  { label: "188 cm \u00B7 6 ft 2 in", range: "65 \u2013 81 kg", over: "81 kg" },
  { label: "189 cm \u00B7 6 ft 2 in", range: "66 \u2013 82 kg", over: "82 kg" },
  { label: "190 cm \u00B7 6 ft 3 in", range: "67 \u2013 83 kg", over: "83 kg" },
];

export default function IdealWeightInfo() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            What is the ideal weight for your height?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            There is no single ideal weight. For any height there is a healthy
            range, and where you sit in it depends on muscle, frame and age.
            This page uses the range doctors use for Asian-Indian adults: the
            weight at which your BMI falls between 18.5 and 22.9.
          </p>
          <p className="mt-4 text-[#1F302B] text-lg leading-relaxed font-bold">
            Straight answer: a healthy weight for 162 cm is 49 to 60 kg, for
            168 cm it is 52 to 65 kg, and for 174 cm it is 56 to 69 kg. The
            table covers every centimetre from 145 to 190.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                How the range is worked out
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">The healthy range is your height in metres, squared, multiplied by 18.5 at the low end and 22.9 at the high end.</li>
                <li className="pl-2">Those are the Asian-Indian cut-offs. Western charts use 18.5 to 24.9, which is why they show a higher &quot;ideal weight&quot; than a chart made for Indian bodies should.</li>
                <li className="pl-2">Indian adults develop visceral fat, insulin resistance and type 2 diabetes at lower body weights, which is why the overweight line sits at BMI 23 here, not 25.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                Does age change your ideal weight?
              </h3>
              <p className="text-[#57534E]">The healthy range itself does not change with age, but what matters inside it does. From the forties onward people lose muscle unless they train, so two people at the same &quot;healthy&quot; weight can carry very different amounts of fat. For older adults, holding the higher end of the range with regular strength exercise is usually better than chasing the lower end.</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                When the range is the wrong tool
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2"><strong className="text-[#1F302B]">Muscular builds.</strong> Muscle is heavier than fat, so people who train can sit above the range with low body fat. Waist-to-hip ratio is the better check.</li>
                <li className="pl-2"><strong className="text-[#1F302B]">Pregnancy.</strong> Weight targets in pregnancy are set by a doctor, not a chart.</li>
                <li className="pl-2"><strong className="text-[#1F302B]">Under 18.</strong> Children and teenagers are still growing; paediatric growth charts apply instead.</li>
                <li className="pl-2"><strong className="text-[#1F302B]">A weight inside the range with a large waist.</strong> Normal-weight central obesity is common in India. If your waist-to-hip ratio is high, the range alone is falsely reassuring.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                What to do with the number
              </h3>
              <p className="text-[#57534E]">If you are above the range, the useful next steps are a <a href="/waist-to-hip-calculator" className="underline">waist-to-hip ratio</a> to see where the weight sits, a <a href="/bmr-calculator" className="underline">BMR estimate</a> to see your daily energy need, and a <a href="/protein-calculator" className="underline">protein target</a> so that any weight you lose is fat rather than muscle. A doctor should read the numbers together before any weight-loss plan starts.</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  Healthy weight by height (Indian adults)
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
                  Healthy range at BMI 18.5 to 22.9, the Asian-Indian cut-offs.
                  Overweight begins at BMI 23 for every height.
                </p>
              </div>
            </div>

            {/* formula */}
            <div className="w-full bg-background rounded-2xl p-6 mt-10">
              <h3 className="font-bold text-[#1F302B] text-base mb-6">Formula:</h3>
              <p className="font-serif text-base text-[#1F302B] mb-8">
                <span className="font-bold tracking-tight">Healthy weight range</span> = height (m)&sup2; {"\u00D7"} 18.5, up to height (m)&sup2; {"\u00D7"} 22.9
              </p>
              <div className="text-[#1F302B] text-base font-light border-t border-[#1F302B]/10 pt-8">
                <span className="font-medium mr-2">Example:</span>
                For 165 cm,
                <p className="font-serif">
                  1.65&sup2; {"\u00D7"} 18.5 = <strong>50 kg</strong> to 1.65&sup2; {"\u00D7"} 22.9 = <strong>62 kg</strong>
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          Sources: WHO expert consultation on BMI in Asian populations, The Lancet (2004). Indian consensus statement for the diagnosis of obesity and the revised cut-offs (2023 update). ICMR-INDIAB studies on obesity in India. This page is general information and is not medical advice.
        </p>

      </div>
    </section>
  );
}
