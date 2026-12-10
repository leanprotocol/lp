"use client";

/**
 * The Hindi BMI calculator on /hi/bmi-calculator.
 * Asian-Indian cut-offs, same as the English page (content/tools.ts bmi):
 * under 18.5 / 18.5-22.9 / 23-24.9 / 25 and above.
 * Clinical figures, change both together.
 */

import { useState } from "react";

export default function BMICalculatorHi() {
  const [cm, setCm] = useState("");
  const [kg, setKg] = useState("");

  const h = parseFloat(cm);
  const w = parseFloat(kg);
  const valid = !isNaN(h) && h >= 120 && h <= 220 && !isNaN(w) && w >= 30 && w <= 250;
  const bmi = valid ? w / ((h / 100) * (h / 100)) : 0;

  const band = !valid ? null : bmi < 18.5 ? 0 : bmi < 23 ? 1 : bmi < 25 ? 2 : 3;

  const BANDS = [
    {
      name: "कम वज़न",
      color: "#A8BEB7",
      note: "आप सेहतमंद रेंज से नीचे हैं। कोई भी वेट प्रोग्राम सोचने से पहले वजह की जाँच डॉक्टर से करवाइए।",
    },
    {
      name: "सेहतमंद रेंज",
      color: "#C8D9A7",
      note: "एशियाई आबादी के लिए यह सेहतमंद रेंज है। अगला बेहतर संकेत है कमर-कूल्हा अनुपात।",
    },
    {
      name: "ओवरवेट (एशियाई कट-ऑफ़)",
      color: "#C9A84C",
      note: "एशियाई-भारतीय कट-ऑफ़ के हिसाब से आप सेहतमंद रेंज से ऊपर हैं — ये कट-ऑफ़ वेस्टर्न से नीचे होते हैं। मेटाबॉलिक जाँच करवाना समझदारी है।",
    },
    {
      name: "ओबीस (एशियाई कट-ऑफ़)",
      color: "#C85A42",
      note: "एशियाई-भारतीय कट-ऑफ़ के हिसाब से यह ओबीस रेंज है। डॉक्टर की देखरेख वाले प्रोग्राम के लिए अपनी पात्रता जाँचना ठीक रहेगा।",
    },
  ];

  const inputCls =
    "w-full rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-lg text-[#1F302B] outline-none focus:border-[#1F302B]";

  return (
    <section className="w-full bg-background py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="m-0 text-[13px] font-bold tracking-[0.08em] text-[#1F302B]">
          मुफ़्त BMI कैलकुलेटर हिंदी में — भारतीय वयस्कों के लिए
        </h1>
        <a href="/bmi-calculator" className="inline-block mt-3 text-sm font-bold text-[#5B746F] underline">
          Read this page in English
        </a>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          भारतीय शरीर के लिए कट-ऑफ़
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          23 है, 25 नहीं।
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* input card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8 space-y-5">
            <span className="font-bold text-[#1F302B] block">आपकी माप</span>
            <input type="number" inputMode="decimal" placeholder="हाइट cm में, जैसे 165" value={cm}
              onChange={(e) => setCm(e.target.value)} className={inputCls} aria-label="हाइट सेंटीमीटर में" />
            <input type="number" inputMode="decimal" placeholder="वज़न किलो में, जैसे 70" value={kg}
              onChange={(e) => setKg(e.target.value)} className={inputCls} aria-label="वज़न किलो में" />
            <p className="text-sm text-[#57534E] leading-relaxed">
              यह कैलकुलेटर एशियाई-भारतीय कट-ऑफ़ इस्तेमाल करता है: सेहतमंद 18.5
              से 22.9, ओवरवेट 23 से, ओबीस 25 से। भारतीय शरीर कम वज़न पर भी पेट
              के अंदर की चर्बी जमा कर लेते हैं, इसलिए यहाँ लाइन नीचे खींची जाती
              है।
            </p>
          </div>

          {/* result card */}
          <div className="bg-[#1F302B] rounded-2xl p-6 md:p-8 text-white">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-4">
              आपका BMI
            </span>
            {valid && band !== null ? (
              <>
                <p className="font-serif text-5xl mb-4">{bmi.toFixed(1)}</p>
                <span
                  className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-5"
                  style={{ backgroundColor: BANDS[band].color, color: "#1F302B" }}
                >
                  {BANDS[band].name}
                </span>
                <div className="space-y-2 text-sm text-white/80 border-t border-white/15 pt-5">
                  <p>{BANDS[band].note}</p>
                  <p>
                    अपनी हाइट की पूरी सेहतमंद वज़न रेंज{" "}
                    <a href="/hi/ideal-weight-calculator" className="underline text-white">आदर्श वज़न कैलकुलेटर</a>{" "}
                    पर देखिए।
                  </p>
                </div>
              </>
            ) : (
              <p className="text-white/70 text-lg">
                हाइट और वज़न डालें — आपका BMI और उसका मतलब यहाँ दिखेगा।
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
