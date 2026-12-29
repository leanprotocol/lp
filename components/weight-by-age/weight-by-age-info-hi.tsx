/**
 * The content of /hi/weight-chart-by-age - Hindi mirror of
 * weight-by-age-info.tsx. Figures match ideal-weight-info-hi.tsx
 * (Asian-Indian BMI cut-offs) - clinical copy, change all together.
 */

const AGES = [
  { label: "18 – 29 साल", note: "मसल के पीक साल — अपनी हाइट की रेंज में कहीं भी ठीक" },
  { label: "30 – 39 साल", note: "मेटाबॉलिज़्म थोड़ा धीमा होता है; तराज़ू से ज़्यादा रोज़ की एक्टिविटी मायने रखती है" },
  { label: "40 – 49 साल", note: "बिना एक्सरसाइज़ मसल घटनी शुरू — प्रोटीन और स्ट्रेंथ ज़रूरी" },
  { label: "50 – 59 साल", note: "रेंज के ऊपरी हिस्से में रहें, हफ़्ते में दो बार स्ट्रेंथ" },
  { label: "60+ साल", note: "वज़न से ज़्यादा ताक़त और बैलेंस — वज़न का लक्ष्य डॉक्टर के साथ तय करें" },
];

const HEIGHTS = [
  { label: "145 cm (4 फ़ीट 9 इंच)", range: "39 – 48 किलो" },
  { label: "150 cm (4 फ़ीट 11 इंच)", range: "42 – 52 किलो" },
  { label: "155 cm (5 फ़ीट 1 इंच)", range: "44 – 55 किलो" },
  { label: "160 cm (5 फ़ीट 3 इंच)", range: "47 – 59 किलो" },
  { label: "165 cm (5 फ़ीट 5 इंच)", range: "50 – 62 किलो" },
  { label: "170 cm (5 फ़ीट 7 इंच)", range: "53 – 66 किलो" },
  { label: "175 cm (5 फ़ीट 9 इंच)", range: "57 – 70 किलो" },
  { label: "180 cm (5 फ़ीट 11 इंच)", range: "60 – 74 किलो" },
  { label: "185 cm (6 फ़ीट 1 इंच)", range: "63 – 78 किलो" },
  { label: "190 cm (6 फ़ीट 3 इंच)", range: "67 – 83 किलो" },
];

export default function WeightByAgeInfoHi() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            उम्र के हिसाब से वज़न कितना होना चाहिए?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            भारत में वज़न को लेकर सबसे ज़्यादा पूछा जाने वाला सवाल — और सच्चा
            जवाब लोगों को चौंकाता है: 18 साल के बाद सेहतमंद वज़न उम्र से नहीं,
            हाइट से तय होता है। जो रेंज 25 की उम्र में सेहतमंद है, वही 45 और 65
            में भी है।
          </p>
          <p className="mt-4 text-[#1F302B] text-lg leading-relaxed font-bold">
            सीधा जवाब: 162 cm हाइट के लिए सेहतमंद वज़न 49 से 60 किलो है, 168 cm के
            लिए 52 से 65 किलो, और 174 cm के लिए 56 से 69 किलो — हर वयस्क उम्र
            में। उम्र से रेंज नहीं बदलती; बदलता है उस वज़न के अंदर का हिसाब —
            मसल या चर्बी।
          </p>
          <p className="mt-4 text-sm text-[#57534E]">
            <a href="/weight-chart-by-age" className="underline">Read this page in English</a>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                उम्र से रेंज क्यों नहीं बदलती
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">सेहतमंद रेंज सिर्फ़ हाइट से निकलती है: हाइट (मीटर में) का वर्ग, गुणा 18.5 से 22.9 — वही एशियाई-भारतीय BMI कट-ऑफ़ जो डॉक्टर भारतीय वयस्कों के लिए इस्तेमाल करते हैं।</li>
                <li className="pl-2">इस फ़ॉर्मूले में उम्र है ही नहीं, क्योंकि जिस वज़न पर सेहत का जोखिम बढ़ता है, वह वयस्क उम्र में ज़्यादा नहीं बदलता।</li>
                <li className="pl-2">फ़ॉर्मूला जो नहीं देख पाता, वह है शरीर की बनावट — और उम्र ठीक उसी को बदलती है।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                40 के बाद क्या बदलता है
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">चालीस के बाद बिना एक्सरसाइज़ के मसल घटने लगती है, इसलिए एक ही वज़न पर दो लोगों के शरीर में चर्बी बहुत अलग हो सकती है।</li>
                <li className="pl-2">बड़ी उम्र में रेंज के ऊपरी हिस्से में रहना और हफ़्ते में दो बार स्ट्रेंथ एक्सरसाइज़ करना, नीचे के आँकड़े के पीछे भागने से बेहतर है।</li>
                <li className="pl-2">दूसरा आधा हिस्सा है प्रोटीन: रोज़ कितना चाहिए, यह <a href="/hi/protein-calculator" className="underline">प्रोटीन कैलकुलेटर</a> बता देगा — ताकि वज़न बदले तो चर्बी घटे, मसल नहीं।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                बच्चों और किशोरों का वज़न
              </h3>
              <p className="text-[#57534E]">यह चार्ट वयस्कों के लिए है। 18 से कम उम्र में सेहतमंद वज़न ग्रोथ के साथ बदलता है, और डॉक्टर ग्रोथ-पर्सेंटाइल चार्ट इस्तेमाल करते हैं — एक फ़िक्स रेंज वहाँ ग़लत जवाब देगी। किसी बच्चे या किशोर के लिए देख रहे हैं, तो सही टूल उनके डॉक्टर का ग्रोथ चार्ट है।</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                इस चार्ट का क्या करें
              </h3>
              <p className="text-[#57534E]">दाईं तरफ़ अपनी हाइट की रेंज देखिए — और 145 से 190 cm तक हर एक cm (और फ़ीट-इंच) का जवाब <a href="/hi/ideal-weight-calculator" className="underline">आदर्श वज़न कैलकुलेटर</a> पर है। रेंज से ऊपर हैं तो <a href="/hi/waist-to-hip-calculator" className="underline">कमर-कूल्हा अनुपात</a> से देखिए वज़न कहाँ बैठा है, और <a href="/hi/bmr-calculator" className="underline">BMR कैलकुलेटर</a> से रोज़ की कैलोरी ज़रूरत निकालिए। कोई भी वेट-लॉस प्लान शुरू करने से पहले ये नंबर डॉक्टर को दिखाएँ।</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  उम्र से क्या बदलता है (रेंज नहीं बदलती)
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
                  हाइट के हिसाब से सेहतमंद वज़न — हर वयस्क उम्र के लिए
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
                  एशियाई-भारतीय BMI कट-ऑफ़ (18.5 – 22.9)। 145 से 190 तक हर cm का
                  जवाब{" "}
                  <a href="/hi/ideal-weight-calculator" className="underline">
                    आदर्श वज़न कैलकुलेटर
                  </a>{" "}
                  पर।
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          स्रोत: WHO expert consultation on BMI in Asian populations, The Lancet
          (2004). Indian consensus statement for the diagnosis of obesity, 2023
          update. यह पेज सामान्य जानकारी है, मेडिकल सलाह नहीं।
        </p>

      </div>
    </section>
  );
}
