/**
 * The Hindi explanation under the calculator on /hi/ideal-weight-calculator.
 * Figures match ideal-weight-info.tsx (Asian-Indian BMI cut-offs) - clinical
 * copy, change both together.
 */

const HEIGHTS = [
  { label: "145 cm (4 फ़ीट 9 इंच)", range: "39 – 48 किलो" },
  { label: "146 cm (4 फ़ीट 9 इंच)", range: "39 – 49 किलो" },
  { label: "147 cm (4 फ़ीट 10 इंच)", range: "40 – 49 किलो" },
  { label: "148 cm (4 फ़ीट 10 इंच)", range: "41 – 50 किलो" },
  { label: "149 cm (4 फ़ीट 11 इंच)", range: "41 – 51 किलो" },
  { label: "150 cm (4 फ़ीट 11 इंच)", range: "42 – 52 किलो" },
  { label: "151 cm (4 फ़ीट 11 इंच)", range: "42 – 52 किलो" },
  { label: "152 cm (5 फ़ीट 0 इंच)", range: "43 – 53 किलो" },
  { label: "153 cm (5 फ़ीट 0 इंच)", range: "43 – 54 किलो" },
  { label: "154 cm (5 फ़ीट 1 इंच)", range: "44 – 54 किलो" },
  { label: "155 cm (5 फ़ीट 1 इंच)", range: "44 – 55 किलो" },
  { label: "156 cm (5 फ़ीट 1 इंच)", range: "45 – 56 किलो" },
  { label: "157 cm (5 फ़ीट 2 इंच)", range: "46 – 56 किलो" },
  { label: "158 cm (5 फ़ीट 2 इंच)", range: "46 – 57 किलो" },
  { label: "159 cm (5 फ़ीट 3 इंच)", range: "47 – 58 किलो" },
  { label: "160 cm (5 फ़ीट 3 इंच)", range: "47 – 59 किलो" },
  { label: "161 cm (5 फ़ीट 3 इंच)", range: "48 – 59 किलो" },
  { label: "162 cm (5 फ़ीट 4 इंच)", range: "49 – 60 किलो" },
  { label: "163 cm (5 फ़ीट 4 इंच)", range: "49 – 61 किलो" },
  { label: "164 cm (5 फ़ीट 5 इंच)", range: "50 – 62 किलो" },
  { label: "165 cm (5 फ़ीट 5 इंच)", range: "50 – 62 किलो" },
  { label: "166 cm (5 फ़ीट 5 इंच)", range: "51 – 63 किलो" },
  { label: "167 cm (5 फ़ीट 6 इंच)", range: "52 – 64 किलो" },
  { label: "168 cm (5 फ़ीट 6 इंच)", range: "52 – 65 किलो" },
  { label: "169 cm (5 फ़ीट 7 इंच)", range: "53 – 65 किलो" },
  { label: "170 cm (5 फ़ीट 7 इंच)", range: "53 – 66 किलो" },
  { label: "171 cm (5 फ़ीट 7 इंच)", range: "54 – 67 किलो" },
  { label: "172 cm (5 फ़ीट 8 इंच)", range: "55 – 68 किलो" },
  { label: "173 cm (5 फ़ीट 8 इंच)", range: "55 – 69 किलो" },
  { label: "174 cm (5 फ़ीट 9 इंच)", range: "56 – 69 किलो" },
  { label: "175 cm (5 फ़ीट 9 इंच)", range: "57 – 70 किलो" },
  { label: "176 cm (5 फ़ीट 9 इंच)", range: "57 – 71 किलो" },
  { label: "177 cm (5 फ़ीट 10 इंच)", range: "58 – 72 किलो" },
  { label: "178 cm (5 फ़ीट 10 इंच)", range: "59 – 73 किलो" },
  { label: "179 cm (5 फ़ीट 10 इंच)", range: "59 – 73 किलो" },
  { label: "180 cm (5 फ़ीट 11 इंच)", range: "60 – 74 किलो" },
  { label: "181 cm (5 फ़ीट 11 इंच)", range: "61 – 75 किलो" },
  { label: "182 cm (6 फ़ीट 0 इंच)", range: "61 – 76 किलो" },
  { label: "183 cm (6 फ़ीट 0 इंच)", range: "62 – 77 किलो" },
  { label: "184 cm (6 फ़ीट 0 इंच)", range: "63 – 78 किलो" },
  { label: "185 cm (6 फ़ीट 1 इंच)", range: "63 – 78 किलो" },
  { label: "186 cm (6 फ़ीट 1 इंच)", range: "64 – 79 किलो" },
  { label: "187 cm (6 फ़ीट 2 इंच)", range: "65 – 80 किलो" },
  { label: "188 cm (6 फ़ीट 2 इंच)", range: "65 – 81 किलो" },
  { label: "189 cm (6 फ़ीट 2 इंच)", range: "66 – 82 किलो" },
  { label: "190 cm (6 फ़ीट 3 इंच)", range: "67 – 83 किलो" },
];

const FEET = [
  { label: "4 फ़ीट 9 इंच (145 cm)", range: "39 – 48 किलो" },
  { label: "4 फ़ीट 10 इंच (147 cm)", range: "40 – 49 किलो" },
  { label: "4 फ़ीट 11 इंच (150 cm)", range: "42 – 52 किलो" },
  { label: "5 फ़ीट 0 इंच (152 cm)", range: "43 – 53 किलो" },
  { label: "5 फ़ीट 1 इंच (155 cm)", range: "44 – 55 किलो" },
  { label: "5 फ़ीट 2 इंच (157 cm)", range: "46 – 56 किलो" },
  { label: "5 फ़ीट 3 इंच (160 cm)", range: "47 – 59 किलो" },
  { label: "5 फ़ीट 4 इंच (163 cm)", range: "49 – 61 किलो" },
  { label: "5 फ़ीट 5 इंच (165 cm)", range: "50 – 62 किलो" },
  { label: "5 फ़ीट 6 इंच (168 cm)", range: "52 – 65 किलो" },
  { label: "5 फ़ीट 7 इंच (170 cm)", range: "53 – 66 किलो" },
  { label: "5 फ़ीट 8 इंच (173 cm)", range: "55 – 69 किलो" },
  { label: "5 फ़ीट 9 इंच (175 cm)", range: "57 – 70 किलो" },
  { label: "5 फ़ीट 10 इंच (178 cm)", range: "59 – 73 किलो" },
  { label: "5 फ़ीट 11 इंच (180 cm)", range: "60 – 74 किलो" },
  { label: "6 फ़ीट 0 इंच (183 cm)", range: "62 – 77 किलो" },
  { label: "6 फ़ीट 1 इंच (185 cm)", range: "63 – 78 किलो" },
  { label: "6 फ़ीट 2 इंच (188 cm)", range: "65 – 81 किलो" },
  { label: "6 फ़ीट 3 इंच (190 cm)", range: "67 – 83 किलो" },
];

export default function IdealWeightInfoHi() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            हाइट के हिसाब से वज़न कितना होना चाहिए?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            कोई एक परफ़ेक्ट वज़न नहीं होता। हर हाइट के लिए एक सेहतमंद रेंज होती
            है, और उसमें आप कहाँ बैठते हैं यह आपकी मसल, शरीर की बनावट और उम्र पर
            निर्भर करता है। यह पेज वही रेंज इस्तेमाल करता है जो डॉक्टर
            एशियाई-भारतीय वयस्कों के लिए मानते हैं: वह वज़न जिस पर आपका BMI 18.5
            से 22.9 के बीच रहता है।
          </p>
          <p className="mt-4 text-[#1F302B] text-lg leading-relaxed font-bold">
            सीधा जवाब: 162 cm हाइट के लिए सेहतमंद वज़न 49 से 60 किलो है, 168 cm के लिए 52 से 65 किलो, और 174 cm के लिए 56 से 69 किलो। नीचे की टेबल में 145 से 190 cm तक, हर cm का जवाब है — और उसके साथ फ़ीट-इंच वाली टेबल भी: 5 फ़ीट 6 इंच के लिए 52 से 65 किलो।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                यह रेंज कैसे निकाली जाती है
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">सेहतमंद रेंज = आपकी हाइट (मीटर में) का वर्ग, जिसे नीचे की तरफ़ 18.5 से और ऊपर की तरफ़ 22.9 से गुणा किया जाता है।</li>
                <li className="pl-2">ये एशियाई-भारतीय कट-ऑफ़ हैं। वेस्टर्न चार्ट 18.5 से 24.9 इस्तेमाल करते हैं, इसीलिए वे भारतीय शरीर के लिए ज़रूरत से ज़्यादा ऊँचा आदर्श वज़न दिखाते हैं।</li>
                <li className="pl-2">भारतीय वयस्कों में कम वज़न पर ही पेट की चर्बी, इंसुलिन रेज़िस्टेंस और टाइप 2 डायबिटीज़ शुरू हो जाती है — इसीलिए यहाँ ओवरवेट की लाइन BMI 25 नहीं, BMI 23 पर है।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                क्या उम्र से आदर्श वज़न बदलता है?
              </h3>
              <p className="text-[#57534E]">सेहतमंद रेंज उम्र से नहीं बदलती, लेकिन उसके अंदर जो चीज़ मायने रखती है वह बदल जाती है। चालीस के बाद बिना एक्सरसाइज़ के मसल घटने लगती है, इसलिए एक ही वज़न पर दो लोगों के शरीर में फैट की मात्रा बहुत अलग हो सकती है। बड़ी उम्र में रेंज के ऊपरी हिस्से में रहना और हफ़्ते में दो बार स्ट्रेंथ एक्सरसाइज़ करना, नीचे के आँकड़े के पीछे भागने से बेहतर है।</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                कब यह रेंज सही जवाब नहीं देती
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2"><strong className="text-[#1F302B]">मसल वाली बॉडी।</strong> मसल फैट से भारी होती है, इसलिए जिम जाने वाले लोग रेंज से ऊपर रहकर भी कम फैट वाले हो सकते हैं। उनके लिए कमर-कूल्हा अनुपात बेहतर जाँच है।</li>
                <li className="pl-2"><strong className="text-[#1F302B]">गर्भावस्था।</strong> प्रेग्नेंसी में वज़न का लक्ष्य चार्ट नहीं, डॉक्टर तय करते हैं।</li>
                <li className="pl-2"><strong className="text-[#1F302B]">18 साल से कम उम्र।</strong> बच्चों और किशोरों के लिए ग्रोथ चार्ट अलग होते हैं।</li>
                <li className="pl-2"><strong className="text-[#1F302B]">नॉर्मल वज़न, बड़ी कमर।</strong> भारत में यह बहुत आम है। अगर वज़न रेंज में है लेकिन कमर बड़ी है, तो अकेली यह रेंज झूठी तसल्ली देती है।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                इस नंबर का क्या करें
              </h3>
              <p className="text-[#57534E]">अगर आप रेंज से ऊपर हैं, तो अगले कदम ये हैं: <a href="/hi/waist-to-hip-calculator" className="underline">कमर-कूल्हा अनुपात</a> देखें कि वज़न कहाँ बैठा है, <a href="/hi/bmr-calculator" className="underline">BMR</a> से रोज़ की कैलोरी ज़रूरत निकालें, और <a href="/hi/protein-calculator" className="underline">प्रोटीन टार्गेट</a> सेट करें ताकि जो वज़न घटे वह फैट हो, मसल नहीं। कोई भी वेट-लॉस प्लान शुरू करने से पहले ये नंबर किसी डॉक्टर को ज़रूर दिखाएँ।</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  हाइट के हिसाब से सेहतमंद वज़न (भारतीय वयस्क)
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
                  सेहतमंद रेंज BMI 18.5 से 22.9 पर (एशियाई-भारतीय कट-ऑफ़)। हर
                  हाइट पर ओवरवेट BMI 23 से शुरू होता है।
                </p>
              </div>
            </div>

            {/* formula */}
            <div className="w-full bg-background rounded-2xl p-6 mt-10">
              <h3 className="font-bold text-[#1F302B] text-base mb-6">फ़ॉर्मूला:</h3>
              <p className="font-serif text-base text-[#1F302B] mb-8">
                <span className="font-bold tracking-tight">सेहतमंद वज़न रेंज</span> = हाइट (मीटर)&sup2; {"×"} 18.5 से लेकर हाइट (मीटर)&sup2; {"×"} 22.9 तक
              </p>
              <div className="text-[#1F302B] text-base font-light border-t border-[#1F302B]/10 pt-8">
                <span className="font-medium mr-2">उदाहरण:</span>
                165 cm के लिए,
                <p className="font-serif">
                  1.65&sup2; {"×"} 18.5 = <strong>50 किलो</strong> से 1.65&sup2; {"×"} 22.9 = <strong>62 किलो</strong> तक
                </p>
              </div>
            </div>

            {/* feet-inch */}
            <div id="by-feet" className="border border-[#1F302B]/10 rounded-2xl bg-white mt-10">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  फ़ीट-इंच के हिसाब से सेहतमंद वज़न
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {FEET.map((f) => (
                  <div key={f.label} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{f.label}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">
                      {f.range}
                    </span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  हर फ़ीट-इंच को नज़दीकी cm में बदलकर वही BMI 18.5–22.9 रेंज
                  लगाई गई है।
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          स्रोत: WHO expert consultation on BMI in Asian populations, The Lancet
          (2004). Indian consensus statement for the diagnosis of obesity, 2023
          update. ICMR-INDIAB. यह पेज सामान्य जानकारी है, मेडिकल सलाह नहीं।
        </p>

      </div>
    </section>
  );
}
