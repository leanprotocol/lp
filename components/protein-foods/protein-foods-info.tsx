/**
 * The explanation under the chart on /protein-in-indian-foods.
 * Clinical copy - figures match the chart above and /protein-calculator.
 * Have a dietitian confirm any change.
 */

export default function ProteinFoodsInfo() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            How much protein do Indian foods really have?
          </h2>
          <a href="/hi/protein-in-indian-foods" className="inline-block mb-4 text-sm font-bold text-[#5B746F] underline">यह चार्ट हिंदी में देखें</a>
          <p className="text-[#57534E] text-lg leading-relaxed">
            Most Indian plates are built on cereals, which carry some protein
            but not enough on their own. The chart above shows where the grams
            actually are, per everyday portion, so you can build meals that
            reach your daily target without changing what your kitchen cooks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                Which Indian food has the most protein?
              </h3>
              <p className="text-[#57534E]">Per 100 g, soya products lead by a distance: soya chunks hold about 52 g and whole soya bean about 37 g. Among everyday foods, peanuts and dals sit around 20 to 24 g per 100 g raw, paneer and chicken around 19 to 22 g. Whey powder is higher still per 100 g, but a normal serving is one 30 g scoop. The honest comparison is always the portion you actually eat: a katori of dal gives about 7 g, a 100 g block of paneer 19 g.</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                Is dal-roti enough protein?
              </h3>
              <p className="text-[#57534E]">Two rotis give about 6 g and a katori of dal about 7 g, so the classic plate holds roughly 13 g. For most adults a main meal should carry 25 to 30 g, so dal-roti alone is about half way there. The gap closes easily: add a katori of curd (5 g) and 50 g of paneer (9 g), or two eggs (12 g), or swap the dal for soya chunks (16 g per 30 g dry).</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                How vegetarians reach their daily target
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">Pair cereals with dals at every meal: the two together supply the amino acids each one lacks alone.</li>
                <li className="pl-2">Make dairy do work: milk, curd and paneer add protein to meals that are otherwise mostly carbohydrate.</li>
                <li className="pl-2">Keep one soya item in the weekly rotation: chunks, whole beans or tofu are the strongest vegetarian sources per rupee.</li>
                <li className="pl-2">Snack on roasted chana or peanuts instead of biscuits: 7 g a handful against almost none.</li>
                <li className="pl-2">Spread it out: the body uses protein better at 25 to 30 g per meal than in one large dinner.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                How much do you need in a day?
              </h3>
              <p className="text-[#57534E]">It depends on your weight and your goal. The Indian allowance for simply staying healthy is about 0.83 g per kg of body weight a day; for losing weight while keeping muscle, studies use 1.2 to 1.6 g per kg. Our <a href="/protein-calculator" className="underline">protein calculator</a> turns that into your personal daily grams, and the <a href="/ideal-weight-calculator" className="underline">ideal weight calculator</a> shows the healthy range the figure is built on.</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  A vegetarian day that reaches 57 g
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10 text-sm">
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]"><strong className="text-[#1F302B]">Breakfast:</strong> besan chilla (2) with curd</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">13 g</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]"><strong className="text-[#1F302B]">Lunch:</strong> 2 rotis, dal, 1 katori curd</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">18 g</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]"><strong className="text-[#1F302B]">Snack:</strong> roasted chana, 1 glass milk</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">15 g</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]"><strong className="text-[#1F302B]">Dinner:</strong> rice with rajma, salad</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">11 g</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4 bg-[#1F302B]/5">
                  <span className="font-bold text-[#1F302B]">Day total</span>
                  <span className="flex-none font-mono text-[#1F302B] font-bold px-2 py-1">57 g</span>
                </div>
                <p className="p-4 text-[#57534E]">
                  Right for roughly 57 to 68 kg at the maintenance level. For
                  weight loss the target rises, so a paneer or soya addition
                  usually comes in.
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          Sources: Indian Food Composition Tables 2017 (National Institute of
          Nutrition). ICMR-NIN, Nutrient Requirements for Indians (2020).
          Leidy and others, The role of protein in weight loss and maintenance,
          American Journal of Clinical Nutrition (2015). This page is general
          information and is not medical advice.
        </p>

      </div>
    </section>
  );
}
