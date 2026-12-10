"use client";

/**
 * The Hindi protein calculator on /hi/protein-calculator.
 * Same figures and rules as the English calculator (content/tools.ts protein):
 * stay 0.83-1.0, lose 1.2-1.6, build 1.4-2.0 g per kg; if BMI is above 23 the
 * weight at BMI 23 is used. Clinical figures, change both together.
 */

import { useState } from "react";

const GOALS = [
  {
    name: "वज़न बनाए रखना",
    low: 0.83,
    high: 1.0,
    note: "आम सेहत के लिए भारतीय (ICMR-NIN 2020) मानक। ऊपरी आंकड़ा उन थालियों के लिए है जो ज़्यादातर अनाज पर टिकी हैं।",
  },
  {
    name: "वज़न घटाना",
    low: 1.2,
    high: 1.6,
    note: "यह रेंज वेट लॉस के दौरान मसल बचाने के लिए स्टडीज़ में इस्तेमाल हुई है। इसे तीनों मील्स में बांटिए और साथ में स्ट्रेंथ एक्सरसाइज़ कीजिए।",
  },
  {
    name: "मसल बनाना",
    low: 1.4,
    high: 2.0,
    note: "उन लोगों के लिए जो हफ़्ते में कई बार स्ट्रेंथ ट्रेनिंग करते हैं।",
  },
];

export default function ProteinCalculatorHi() {
  const [kg, setKg] = useState("");
  const [cm, setCm] = useState("");
  const [goal, setGoal] = useState(1);

  const w = parseFloat(kg);
  const h = parseFloat(cm);
  const valid = !isNaN(w) && w >= 30 && w <= 250 && !isNaN(h) && h >= 120 && h <= 220;
  const m2 = valid ? (h / 100) * (h / 100) : 0;
  const bmi = valid ? w / m2 : 0;
  const usedKg = valid && bmi > 23 ? 23 * m2 : w;
  const g = GOALS[goal];
  const lo = valid ? usedKg * g.low : 0;
  const hi = valid ? usedKg * g.high : 0;
  const r = (n: number) => Math.round(n);

  const inputCls =
    "w-full rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-lg text-[#1F302B] outline-none focus:border-[#1F302B]";
  const pill = (on: boolean) =>
    "px-4 py-2 rounded-full text-sm font-bold transition-colors " +
    (on ? "bg-[#1F302B] text-white" : "bg-[#1F302B]/5 text-[#1F302B]");

  return (
    <section className="w-full bg-background py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="m-0 text-[13px] font-bold tracking-[0.08em] text-[#1F302B]">
          मुफ़्त प्रोटीन कैलकुलेटर हिंदी में — ग्राम प्रति दिन
        </h1>
        <a href="/protein-calculator" className="inline-block mt-3 text-sm font-bold text-[#5B746F] underline">
          Read this page in English
        </a>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          वेट लॉस में सबसे पहले
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          प्रोटीन तय होता है।
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* input card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8 space-y-5">
            <input type="number" inputMode="decimal" placeholder="वज़न किलो में, जैसे 70" value={kg}
              onChange={(e) => setKg(e.target.value)} className={inputCls} aria-label="वज़न किलो में" />
            <input type="number" inputMode="decimal" placeholder="हाइट cm में, जैसे 165" value={cm}
              onChange={(e) => setCm(e.target.value)} className={inputCls} aria-label="हाइट सेंटीमीटर में" />
            <div>
              <span className="block font-bold text-[#1F302B] mb-2 text-sm">आपका लक्ष्य</span>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((x, i) => (
                  <button key={x.name} type="button" onClick={() => setGoal(i)} className={pill(goal === i)}>
                    {x.name}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-sm text-[#57534E] leading-relaxed">
              किडनी की बीमारी, प्रेग्नेंसी या ब्रेस्टफ़ीडिंग में प्रोटीन का
              लक्ष्य डॉक्टर से पूछकर ही तय कीजिए।
            </p>
          </div>

          {/* result card */}
          <div className="bg-[#1F302B] rounded-2xl p-6 md:p-8 text-white">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-4">
              आपका रोज़ का प्रोटीन
            </span>
            {valid ? (
              <>
                <p className="font-serif text-5xl mb-2">
                  {r(lo)} &ndash; {r(hi)} <span className="text-2xl">ग्राम/दिन</span>
                </p>
                <p className="text-sm text-white/70 mb-5">
                  यानी 3 मील्स में क़रीब {r(lo / 3)} से {r(hi / 3)} ग्राम हर मील।
                </p>
                <div className="space-y-2 text-sm text-white/80 border-t border-white/15 pt-5">
                  {bmi > 23 && (
                    <p>
                      आपका BMI 23 से ऊपर है, इसलिए यह आंकड़ा {r(usedKg)} किलो पर
                      निकाला गया है — आपकी हाइट पर BMI 23 का वज़न। प्रोटीन की
                      ज़रूरत मसल और अंगों से तय होती है, चर्बी से नहीं।
                    </p>
                  )}
                  <p>{g.note}</p>
                </div>
              </>
            ) : (
              <p className="text-white/70 text-lg">
                वज़न, हाइट और लक्ष्य चुनिए — रोज़ के ग्राम यहाँ दिखेंगे।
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
