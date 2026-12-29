/**
 * The Hindi explanation under the calculator on /hi/bmi-calculator.
 * Content mirrors bmi-info.tsx; cut-offs match content/tools.ts.
 * Clinical copy, change both together.
 */

const CATEGORIES = [
  { label: "कम वज़न", range: "18.5 से नीचे" },
  { label: "सेहतमंद रेंज", range: "18.5 – 22.9" },
  { label: "ओवरवेट", range: "23.0 – 24.9" },
  { label: "ओबीस", range: "25.0 और ऊपर" },
];

const OVERWEIGHT_AT = [
  { label: "145 cm (4 फ़ीट 9 इंच)", from: "48 किलो से" },
  { label: "150 cm (4 फ़ीट 11 इंच)", from: "52 किलो से" },
  { label: "155 cm (5 फ़ीट 1 इंच)", from: "55 किलो से" },
  { label: "160 cm (5 फ़ीट 3 इंच)", from: "59 किलो से" },
  { label: "165 cm (5 फ़ीट 5 इंच)", from: "63 किलो से" },
  { label: "170 cm (5 फ़ीट 7 इंच)", from: "66 किलो से" },
  { label: "175 cm (5 फ़ीट 9 इंच)", from: "70 किलो से" },
  { label: "180 cm (5 फ़ीट 11 इंच)", from: "75 किलो से" },
  { label: "185 cm (6 फ़ीट 1 इंच)", from: "79 किलो से" },
  { label: "190 cm (6 फ़ीट 3 इंच)", from: "83 किलो से" },
];

export default function BMIInfoHi() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            BMI क्या होता है?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            BMI यानी बॉडी मास इंडेक्स: आपके वज़न और हाइट का अनुपात। डॉक्टर,
            डाइटीशियन और हेल्थ इंश्योरेंस कंपनियाँ इसे पहली जाँच की तरह
            इस्तेमाल करती हैं — यह अंदाज़ा देने के लिए कि वज़न हाइट के हिसाब से
            ठीक है या नहीं। यह एक स्क्रीनिंग टूल है, पूरी कहानी नहीं।
          </p>
          <p className="mt-4 text-[#1F302B] text-lg leading-relaxed font-bold">
            सीधा जवाब: भारतीय वयस्कों के लिए सेहतमंद BMI 18.5 से 22.9 है; 23 से ओवरवेट और 25 से ओबेसिटी शुरू होती है। 160 cm हाइट पर 59 किलो से और 170 cm पर 66 किलो से ओवरवेट — नीचे की टेबल में हर हाइट का आँकड़ा है।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                भारतीयों के लिए कट-ऑफ़ नीचे क्यों हैं?
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">भारतीय शरीर कम वज़न पर भी पेट के अंदर (विसरल) चर्बी जमा कर लेते हैं, और उसी चर्बी से डायबिटीज़ और दिल की बीमारी का जोखिम बढ़ता है।</li>
                <li className="pl-2">इसीलिए एशियाई-भारतीय कट-ऑफ़ में ओवरवेट 23 से शुरू होता है, 25 से नहीं — वही कट-ऑफ़ यह पेज इस्तेमाल करता है।</li>
                <li className="pl-2">वेस्टर्न कैलकुलेटर 24 के BMI को नॉर्मल बताएगा; भारतीय शरीर के लिए वह ओवरवेट रेंज है।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                BMI की सीमाएँ
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">BMI मसल और चर्बी में फ़र्क़ नहीं करता — एक एथलीट और एक अनफ़िट व्यक्ति का BMI एक जैसा हो सकता है।</li>
                <li className="pl-2">यह नहीं बताता कि चर्बी बैठी कहाँ है, जबकि जोखिम के लिए वही सबसे अहम है।</li>
                <li className="pl-2">2023 में अमेरिकन मेडिकल एसोसिएशन ने भी कहा कि सेहत आँकने के लिए अकेले BMI का इस्तेमाल नहीं होना चाहिए।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                BMI के साथ क्या देखें?
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2"><a href="/hi/waist-to-hip-calculator" className="underline">कमर-कूल्हा अनुपात</a> — चर्बी कहाँ बैठी है, यह BMI से बेहतर बताता है।</li>
                <li className="pl-2">ब्लड शुगर, कोलेस्ट्रॉल और ब्लड प्रेशर की जाँच।</li>
                <li className="pl-2">रोज़ की आदतें: खान-पान, नींद, एक्टिविटी और स्ट्रेस।</li>
                <li className="pl-2">सबसे सही आकलन वही है जो डॉक्टर या न्यूट्रिशनिस्ट आपके पूरे प्रोफ़ाइल को देखकर करे।</li>
              </ul>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  वज़न की श्रेणियाँ (भारतीय वयस्क)
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {CATEGORIES.map((c) => (
                  <div key={c.label} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{c.label}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">{c.range}</span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  एशियाई-भारतीय कट-ऑफ़ — वेस्टर्न चार्ट से नीचे, क्योंकि जोखिम
                  पहले शुरू होता है।
                </p>
              </div>
            </div>

            {/* formula */}
            <div className="w-full bg-background rounded-2xl p-6 mt-10">
              <h3 className="font-bold text-[#1F302B] text-base mb-6">फ़ॉर्मूला:</h3>
              <p className="font-serif text-base text-[#1F302B] mb-8">
                <span className="font-bold tracking-tight">BMI</span> = वज़न (किलो) {"÷"} हाइट (मीटर)&sup2;
              </p>
              <div className="text-[#1F302B] text-base font-light border-t border-[#1F302B]/10 pt-8">
                <span className="font-medium mr-2">उदाहरण:</span>
                70 किलो और 1.70 मीटर के लिए,
                <p className="font-serif mt-1">BMI = 70 / (1.70)&sup2; = <strong>24.2</strong> — यानी भारतीय कट-ऑफ़ से ओवरवेट, जबकि वेस्टर्न चार्ट इसे नॉर्मल कहता।</p>
              </div>
            </div>

            {/* overweight thresholds */}
            <div id="overweight-se" className="border border-[#1F302B]/10 rounded-2xl bg-white mt-10">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  किस वज़न से ओवरवेट? (हाइट के हिसाब से)
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {OVERWEIGHT_AT.map((o) => (
                  <div key={o.label} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{o.label}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">
                      {o.from}
                    </span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  BMI 23 (एशियाई-भारतीय कट-ऑफ़) जिस वज़न पर पहुँचता है। अपनी
                  हाइट की पूरी सेहतमंद रेंज{" "}
                  <a href="/hi/ideal-weight-calculator" className="underline">
                    आदर्श वज़न कैलकुलेटर
                  </a>{" "}
                  पर देखिए।
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          स्रोत: WHO expert consultation on BMI in Asian populations, The
          Lancet (2004)। Indian consensus statement for the diagnosis of
          obesity, 2023 update। American Medical Association policy on BMI
          (2023)। यह पेज सामान्य जानकारी है, मेडिकल सलाह नहीं।
        </p>

      </div>
    </section>
  );
}
