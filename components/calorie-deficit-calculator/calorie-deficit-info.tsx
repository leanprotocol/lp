/**
 * The explanation under the calculator on /calorie-deficit-calculator.
 * Clinical copy - the figures match the calculator above and the BMR page.
 * Change together, and have a doctor confirm changes.
 */

export default function CalorieDeficitInfo() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            What is a calorie deficit, and how big should it be?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            A calorie deficit means eating fewer calories than your body spends
            in a day. It is the mechanism behind every weight-loss method, from
            diets to medicines to surgery. Most supervised plans sit 300 to 500
            kcal below maintenance: enough to move weight, small enough to hold
            on to muscle and to be livable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                How the calculator gets your number
              </h3>
              <p className="text-[#57534E]">It starts from your BMR, the calories your body burns at complete rest, using the Mifflin-St Jeor formula: the same one on our <a href="/bmr-calculator" className="underline">BMR calculator</a>. That is multiplied by an activity factor, from 1.2 for a desk-bound day to 1.9 for hard daily training, to give your maintenance calories. The targets shown are simply maintenance minus 300 and minus 500 kcal.</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                Why bigger cuts backfire
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">Very low-calorie days cost muscle, not just fat, and the lost muscle lowers your BMR, which makes regain easier later.</li>
                <li className="pl-2">Hunger rises as intake falls; a gap you cannot live with for months produces a rebound, not a result.</li>
                <li className="pl-2">Below roughly 1,200 kcal a day for women and 1,500 for men it becomes hard to meet protein and micronutrient needs from food. Targets that low belong under a doctor or dietitian&apos;s supervision, with blood work, never taken from a calculator.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                How to make the gap on an Indian plate
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">Trim refined carbohydrates and added oil first: smaller rice and sugar portions, less oil in the tadka, fewer fried snacks.</li>
                <li className="pl-2">Keep the dal, eggs, paneer, curd and vegetables: protein at every meal is what protects muscle while the weight comes down. Our <a href="/protein-calculator" className="underline">protein calculator</a> gives your daily grams.</li>
                <li className="pl-2">Watch liquid calories: sweet tea and coffee, packaged juices and sugary drinks can quietly erase a 300 kcal gap.</li>
                <li className="pl-2">Do not skip meals to bank calories: it usually ends in a larger dinner and a worse day overall.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                When a deficit alone is not the answer
              </h3>
              <p className="text-[#57534E]">If you have diabetes, thyroid disease or any condition treated with regular medication, or if structured attempts have not moved your weight, the deficit should be set by a doctor who can see the whole picture; some situations call for medical treatment alongside the diet. Appetite itself is hormonal, which is why willpower against it is a poor long-term plan and why supervised programmes work better than solo ones.</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  Worked example: 70 kg, 170 cm, 30-year-old man
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10 text-sm">
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]">BMR (Mifflin-St Jeor)</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">1,618 kcal</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]">Maintenance at light activity (&times; 1.375)</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">2,224 kcal</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]">Moderate gap (&minus;300)</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">1,924 kcal</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]">Standard gap (&minus;500)</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">1,724 kcal</span>
                </div>
                <p className="p-4 text-[#57534E]">
                  Recalculate as weight changes: a lighter body burns fewer
                  calories, which is one reason loss slows over time and why
                  the gap is reviewed, not set once.
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          Sources: Mifflin and others, A new predictive equation for resting
          energy expenditure in healthy individuals, American Journal of
          Clinical Nutrition (1990). ICMR-NIN, Nutrient Requirements for
          Indians (2020). This page is general information and is not medical
          advice; calorie targets for anyone with a medical condition belong
          with their doctor.
        </p>

      </div>
    </section>
  );
}
