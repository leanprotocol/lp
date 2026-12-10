/**
 * The Hindi explanation under the calculator on /hi/protein-calculator.
 * Figures match protein-info.tsx and content/tools.ts - clinical copy,
 * change both together; have a dietitian confirm any change.
 */

const RANGES = [
  { goal: "वज़न बनाए रखना", range: "0.83 – 1.0 ग्राम/किलो" },
  { goal: "वज़न घटाना", range: "1.2 – 1.6 ग्राम/किलो" },
  { goal: "मसल बनाना", range: "1.4 – 2.0 ग्राम/किलो" },
];

const FOODS = [
  { food: "चिकन", portion: "100 ग्राम, कच्चा", protein: "22 ग्राम" },
  { food: "मछली (रोहू)", portion: "100 ग्राम, कच्ची", protein: "20 ग्राम" },
  { food: "पनीर", portion: "100 ग्राम", protein: "19 ग्राम" },
  { food: "सोयाबीन", portion: "30 ग्राम, सूखा", protein: "11 ग्राम" },
  { food: "दूध", portion: "1 गिलास, 250 ml", protein: "8 ग्राम" },
  { food: "दाल (तुअर/मूँग)", portion: "1 कटोरी (30 ग्राम सूखी दाल)", protein: "7 ग्राम" },
  { food: "मूँगफली", portion: "30 ग्राम, छोटी मुट्ठी", protein: "7 ग्राम" },
  { food: "अंडा", portion: "1 पूरा", protein: "6 ग्राम" },
  { food: "राजमा", portion: "1 कटोरी (30 ग्राम सूखा)", protein: "6 ग्राम" },
  { food: "चावल", portion: "1 कटोरी (50 ग्राम सूखा)", protein: "4 ग्राम" },
  { food: "रोटी", portion: "1 मीडियम, 30 ग्राम आटा", protein: "3 ग्राम" },
];

export default function ProteinInfoHi() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            रोज़ कितना प्रोटीन चाहिए?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            जवाब ज़्यादातर आपके वज़न और लक्ष्य पर टिका है: वज़न वहीं रखना है,
            फैट घटाना है या मसल बनानी है। ऊपर का कैलकुलेटर ग्राम में रेंज दे
            देता है — यहाँ बताया है कि वह कैसे निकलती है और रोज़ के भारतीय
            खाने से उस तक कैसे पहुँचा जाए।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                कैलकुलेटर काम कैसे करता है
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">आपके वज़न (किलो) को लक्ष्य के हिसाब से ग्राम-प्रति-किलो से गुणा किया जाता है।</li>
                <li className="pl-2">वज़न बनाए रखने के लिए 0.83 से 1.0: 0.83 भारतीय वयस्कों के लिए ICMR-NIN (2020) का मानक है; ऊपरी आंकड़ा उन थालियों के लिए जो ज़्यादातर अनाज पर टिकी हैं।</li>
                <li className="pl-2">वज़न घटाने के लिए 1.2 से 1.6 — वेट लॉस के दौरान मसल बचाने के लिए स्टडीज़ में इस्तेमाल हुई रेंज।</li>
                <li className="pl-2">मसल बनाने के लिए 1.4 से 2.0 — स्पोर्ट्स-न्यूट्रिशन की रेंज, नियमित ट्रेनिंग करने वालों के लिए।</li>
                <li className="pl-2">अगर आपका BMI 23 से ऊपर है, तो आपकी हाइट पर BMI 23 वाला वज़न इस्तेमाल होता है — प्रोटीन की ज़रूरत मसल और अंगों से तय होती है, चर्बी से नहीं।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                दिन भर में कैसे बाँटें
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">हर मुख्य मील में क़रीब 25 से 30 ग्राम प्रोटीन रखिए — सारा प्रोटीन रात के खाने में नहीं।</li>
                <li className="pl-2">अगर कोई मील ज़्यादातर रोटी, चावल, पोहा या उपमा है, तो उसमें एक प्रोटीन वाली चीज़ जोड़िए: अंडा, पनीर, दाल, स्प्राउट्स, दही, दूध, चिकन या मछली।</li>
                <li className="pl-2">हफ़्ते में कम से कम दो बार स्ट्रेंथ एक्सरसाइज़ कीजिए — प्रोटीन और स्ट्रेंथ ट्रेनिंग मिलकर ही वेट लॉस में मसल बचाते हैं।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                ये आंकड़े कब लागू नहीं होते
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2"><strong className="text-[#1F302B]">किडनी की बीमारी।</strong> कम किडनी फ़ंक्शन में अक्सर प्रोटीन सीमित रखा जाता है — डॉक्टर से पूछे बिना मत बढ़ाइए।</li>
                <li className="pl-2"><strong className="text-[#1F302B]">प्रेग्नेंसी और ब्रेस्टफ़ीडिंग।</strong> ज़रूरतें अलग तरह से निकाली जाती हैं; यह कैलकुलेटर उन्हें कवर नहीं करता।</li>
                <li className="pl-2"><strong className="text-[#1F302B]">18 साल से कम।</strong> यह कैलकुलेटर सिर्फ़ वयस्कों के लिए है।</li>
                <li className="pl-2"><strong className="text-[#1F302B]">65 साल से ऊपर।</strong> विशेषज्ञ कम से कम 1.0 से 1.2 ग्राम/किलो की सलाह देते हैं, वज़न न घटाते हुए भी।</li>
                <li className="pl-2"><strong className="text-[#1F302B]">वेट-लॉस दवा या सर्जरी के बाद।</strong> भूख कम होती है, इसलिए लक्ष्य डॉक्टर या डाइटीशियन तय करें।</li>
              </ul>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">प्रोटीन प्रति किलो वज़न, प्रति दिन</h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {RANGES.map((x) => (
                  <div key={x.goal} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{x.goal}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">{x.range}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#1F302B]/10 rounded-2xl bg-white mt-8">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">रोज़ के भारतीय खाने में प्रोटीन</h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {FOODS.map((f) => (
                  <div key={f.food} className="flex justify-between items-center gap-4 p-4">
                    <span className="text-sm">
                      <span className="font-bold text-[#1F302B]">{f.food}</span>
                      <span className="block text-[#57534E]">{f.portion}</span>
                    </span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">{f.protein}</span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  Indian Food Composition Tables 2017 से राउंड किए गए आंकड़े।
                  50 से ज़्यादा चीज़ों की पूरी लिस्ट{" "}
                  <a href="/protein-in-indian-foods" className="underline">यहाँ है (अंग्रेज़ी में)</a>।
                </p>
              </div>
            </div>

            {/* formula */}
            <div className="w-full bg-background rounded-2xl p-6 mt-10">
              <h3 className="font-bold text-[#1F302B] text-base mb-6">फ़ॉर्मूला:</h3>
              <p className="font-serif text-base text-[#1F302B] mb-8">
                <span className="font-bold tracking-tight">रोज़ का प्रोटीन</span> = वज़न (किलो) {"×"} ग्राम प्रति किलो
              </p>
              <div className="text-[#1F302B] text-base font-light border-t border-[#1F302B]/10 pt-8">
                <span className="font-medium mr-2">उदाहरण:</span>
                66 किलो, लक्ष्य वज़न घटाना,
                <p className="font-serif">
                  66 {"×"} 1.2 = <strong>79 ग्राम</strong> से 66 {"×"} 1.6 = <strong>106 ग्राम</strong> रोज़
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          स्रोत: ICMR-NIN, Nutrient Requirements for Indians (2020)। Leidy and
          others, American Journal of Clinical Nutrition (2015)। International
          Society of Sports Nutrition (2017)। PROT-AGE Study Group (2013)।
          Indian Food Composition Tables (2017)। यह पेज सामान्य जानकारी है,
          मेडिकल सलाह नहीं।
        </p>

      </div>
    </section>
  );
}
