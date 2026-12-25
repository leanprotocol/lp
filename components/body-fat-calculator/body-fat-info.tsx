/**
 * The explanation under the calculator on /body-fat-calculator.
 * Clinical copy - the bands match the calculator above (ACE categories) and
 * the method is the US Navy circumference formula. Change both together.
 */

/* ACE body fat categories, percent - same figures as the calculator */
const BANDS = [
  { label: "Essential fat", men: "2 \u2013 5%", women: "10 \u2013 13%" },
  { label: "Athletic", men: "6 \u2013 13%", women: "14 \u2013 20%" },
  { label: "Fit", men: "14 \u2013 17%", women: "21 \u2013 24%" },
  { label: "Average", men: "18 \u2013 24%", women: "25 \u2013 31%" },
  { label: "High", men: "25%+", women: "32%+" },
];

export default function BodyFatInfo() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            What is a normal body fat percentage?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            For men, 18 to 24% is the average band and anything from 25% counts
            as high; for women, average is 25 to 31% and high starts at 32%.
            Women naturally carry more essential fat than men, so the bands sit
            higher. Where you should be inside the healthy bands depends on
            your age, training and health, not on a chart alone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                How the tape-measure method works
              </h3>
              <p className="text-[#57534E]">The US Navy developed a formula in 1984 that estimates body fat from circumferences: neck and waist for men, with hips added for women, against height. It works because fat settles at the waist and hips while the neck stays mostly lean, so the difference between the measurements tracks how much of your body is fat. In validation studies it lands within roughly 3 to 4 percentage points of laboratory methods for most people.</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                Body fat percentage vs BMI
              </h3>
              <p className="text-[#57534E]">BMI only weighs you against your height, so it cannot tell a muscular 80 kg from a high-fat 80 kg. Body fat percentage is the number BMI is trying to approximate. The two work best together: <a href="/bmi-calculator" className="underline">BMI with the Indian cut-offs</a> for a quick screen, this estimate for what the weight is made of, and the <a href="/waist-to-hip-calculator" className="underline">waist-to-hip ratio</a> for where the fat sits, which drives the health risk.</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                How to measure accurately
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">Measure in the morning, before eating, against bare skin, standing relaxed without pulling the stomach in.</li>
                <li className="pl-2">Neck: just below the Adam&apos;s apple, tape sloping slightly down at the front.</li>
                <li className="pl-2">Waist: for men at the navel; for women at the narrowest point. Hips (women): at the widest point.</li>
                <li className="pl-2">Take each measurement twice and use the average. Repeat monthly under the same conditions, because the trend is the useful number.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                When this estimate is the wrong tool
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2"><strong className="text-[#1F302B]">Pregnancy.</strong> The formula does not apply; weight guidance in pregnancy comes from a doctor.</li>
                <li className="pl-2"><strong className="text-[#1F302B]">Under 18.</strong> Children and teenagers need paediatric methods.</li>
                <li className="pl-2"><strong className="text-[#1F302B]">Very muscular or very lean builds.</strong> The formula drifts at the extremes; a DEXA scan or bioimpedance reading is better there.</li>
                <li className="pl-2"><strong className="text-[#1F302B]">Medical decisions.</strong> If a treatment depends on body composition, it should be measured clinically, not with a tape.</li>
              </ul>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  Body fat categories (ACE)
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                <div className="flex justify-between items-center gap-4 p-4 text-xs font-bold uppercase tracking-wider text-[#5B746F]">
                  <span>Category</span>
                  <span className="flex gap-6"><span>Men</span><span>Women</span></span>
                </div>
                {BANDS.map((b) => (
                  <div key={b.label} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{b.label}</span>
                    <span className="flex gap-3">
                      <span className="font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">{b.men}</span>
                      <span className="font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">{b.women}</span>
                    </span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  Bands from the American Council on Exercise. Essential fat is
                  the minimum the body needs to function; sitting there is not
                  a goal.
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          Sources: Hodgdon and Beckett, Prediction of percent body fat for US
          Navy men and women from body circumferences and height, Naval Health
          Research Center (1984). American Council on Exercise body fat
          percentage categories. This page is general information and is not
          medical advice.
        </p>

      </div>
    </section>
  );
}
