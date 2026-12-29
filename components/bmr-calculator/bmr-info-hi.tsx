/**
 * The Hindi explanation under the calculator on /hi/bmr-calculator.
 * Content mirrors bmr-info.tsx - clinical copy, change both together.
 */

const BMR_BY_WEIGHT = [
  { label: "50 किलो", value: "पुरुष 1,418 / महिला 1,177" },
  { label: "55 किलो", value: "पुरुष 1,468 / महिला 1,227" },
  { label: "60 किलो", value: "पुरुष 1,518 / महिला 1,277" },
  { label: "65 किलो", value: "पुरुष 1,568 / महिला 1,327" },
  { label: "70 किलो", value: "पुरुष 1,618 / महिला 1,377" },
  { label: "75 किलो", value: "पुरुष 1,668 / महिला 1,427" },
  { label: "80 किलो", value: "पुरुष 1,718 / महिला 1,477" },
  { label: "85 किलो", value: "पुरुष 1,768 / महिला 1,527" },
  { label: "90 किलो", value: "पुरुष 1,818 / महिला 1,577" },
  { label: "95 किलो", value: "पुरुष 1,868 / महिला 1,627" },
  { label: "100 किलो", value: "पुरुष 1,918 / महिला 1,677" },
];

export default function BMRInfoHi() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            BMR क्या होता है?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            BMR यानी बेसल मेटाबॉलिक रेट: वे कैलोरी जो आपका शरीर पूरे आराम में
            भी जलाता है — साँस लेने, दिल धड़कने और शरीर का तापमान बनाए रखने
            में। इसे शरीर के इंजन का आइडल मोड समझिए। दिन भर में जो कुल कैलोरी
            खर्च होती है, उसका लगभग 60 से 70 प्रतिशत हिस्सा BMR ही होता है।
          </p>
          <p className="mt-4 text-[#1F302B] text-lg leading-relaxed font-bold">
            सीधा जवाब: 30 साल, 70 किलो और 170 cm के पुरुष का BMR क़रीब 1,618 kcal/दिन होता है; 60 किलो, 158 cm की महिला का क़रीब 1,277। आपकी सटीक संख्या ऊपर का कैलकुलेटर 10 सेकंड में बता देगा।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                BMR जानने से क्या फ़ायदा?
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">वज़न घटाना, बनाए रखना या मसल बनाना — तीनों की प्लानिंग इसी नंबर से शुरू होती है।</li>
                <li className="pl-2">BMR को एक्टिविटी से गुणा करने पर रोज़ की कुल कैलोरी ज़रूरत (TDEE) निकलती है — वह संख्या जिस पर आपका वज़न स्थिर रहता है।</li>
                <li className="pl-2">उससे कम खाने पर वज़न घटता है, ज़्यादा खाने पर बढ़ता है — इतनी सी बात पर पूरा हिसाब टिका है।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                BMR और मसल का रिश्ता
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">मसल आराम में भी फैट से ज़्यादा कैलोरी जलाती है, इसलिए जितनी ज़्यादा मसल, उतना ऊँचा BMR।</li>
                <li className="pl-2">कम BMR अक्सर ज़्यादा बॉडी फैट और इंसुलिन रेज़िस्टेंस से जुड़ा होता है — जो भारत में टाइप 2 डायबिटीज़ की बड़ी वजह है।</li>
                <li className="pl-2">इसीलिए वेट लॉस में सबसे ज़रूरी है मसल बचाना: प्रोटीन और हफ़्ते में दो-तीन बार स्ट्रेंथ एक्सरसाइज़।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                BMR से वज़न कैसे घटाएँ
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">ऊपर का कैलकुलेटर आपकी रोज़ की कुल ज़रूरत (TDEE) बता देता है — वज़न घटाने के लिए उससे कुछ सौ कैलोरी कम खाना काफ़ी है।</li>
                <li className="pl-2">बहुत बड़ा डेफ़िसिट उल्टा पड़ता है: वज़न के साथ मसल भी जाती है और वापसी तेज़ होती है।</li>
                <li className="pl-2">हर मील में प्रोटीन रखें — कितना, यह हमारा <a href="/hi/protein-calculator" className="underline">प्रोटीन कैलकुलेटर</a> बता देगा।</li>
                <li className="pl-2">वज़न घटने के साथ BMR भी घटता है — इसीलिए कुछ महीनों बाद वज़न घटना धीमा हो जाता है। यह नॉर्मल है, दोबारा कैलकुलेट कीजिए।</li>
                <li className="pl-2">कोई भी डाइट प्लान किसी डॉक्टर या डाइटीशियन के साथ बनाना फ़ॉर्मूले से हमेशा बेहतर है — ख़ासकर अगर कोई बीमारी या दवा चल रही हो।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                क्या ज़्यादा BMR हमेशा अच्छा है?
              </h3>
              <p className="text-[#57534E]">ज़रूरी नहीं। असामान्य रूप से ऊँचा BMR थायरॉइड की समस्या (हाइपरथायरॉइडिज़्म) या सूजन जैसी स्थितियों का संकेत भी हो सकता है। अगर नतीजा आपकी उम्र और शरीर के हिसाब से बहुत ऊँचा या बहुत नीचा लगे, तो डॉक्टर से जाँच करवाइए।</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  फ़ॉर्मूला (Mifflin-St Jeor)
                </h3>
              </div>
              <div className="p-6 text-[#1F302B] space-y-6">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#5B746F] mb-2">पुरुष</span>
                  <p className="font-serif text-base">BMR = 10 {"×"} वज़न (किलो) + 6.25 {"×"} हाइट (cm) {"−"} 5 {"×"} उम्र + 5</p>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#5B746F] mb-2">महिला</span>
                  <p className="font-serif text-base">BMR = 10 {"×"} वज़न (किलो) + 6.25 {"×"} हाइट (cm) {"−"} 5 {"×"} उम्र {"−"} 161</p>
                </div>
                <div className="border-t border-[#1F302B]/10 pt-5 text-base">
                  <span className="font-medium mr-2">उदाहरण:</span>
                  <span className="text-[#57534E]">(पुरुष, 30 साल, 70 किलो, 170 cm)</span>
                  <p className="font-serif mt-2">BMR = 700 + 1062.5 {"−"} 150 + 5 = <strong>क़रीब 1,618 kcal/दिन</strong></p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t-4 border-[#1F302B] pt-6">
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30 text-sm">
                <li className="pl-2">कोई एक आदर्श BMR नहीं होता — यह उम्र, लिंग, मसल और शरीर के साइज़ पर निर्भर करता है।</li>
                <li className="pl-2">मोटे तौर पर औसत: महिलाओं में क़रीब 1,400 और पुरुषों में क़रीब 1,700 kcal/दिन — पर ये सिर्फ़ अनुमान हैं।</li>
                <li className="pl-2">अपनी हाइट की सेहतमंद वज़न रेंज <a href="/hi/ideal-weight-calculator" className="underline">आदर्श वज़न कैलकुलेटर (हिंदी)</a> पर देखिए।</li>
              </ul>
            </div>

            {/* BMR by weight */}
            <div id="by-weight" className="border border-[#1F302B]/10 rounded-2xl bg-white mt-10">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  वज़न के हिसाब से अनुमानित BMR (kcal/दिन)
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {BMR_BY_WEIGHT.map((b) => (
                  <div key={b.label} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{b.label}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">
                      {b.value}
                    </span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  अनुमान Mifflin-St Jeor से: उम्र 30, पुरुष 170 cm, महिला 158
                  cm। आपकी हाइट-उम्र की सटीक संख्या ऊपर का कैलकुलेटर देगा।
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          स्रोत: Mifflin MD and others, American Journal of Clinical Nutrition
          (1990). Cleveland Clinic and Integris Health on average BMR. यह पेज
          सामान्य जानकारी है, मेडिकल सलाह नहीं।
        </p>

      </div>
    </section>
  );
}
