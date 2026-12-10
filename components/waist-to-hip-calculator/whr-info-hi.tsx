/**
 * The Hindi explanation under the calculator on /hi/waist-to-hip-calculator.
 * Content mirrors waist-to-hip-info.tsx; WHO cut-offs match content/tools.ts.
 * Clinical copy, change both together.
 */

const MEN = [
  { label: "कम जोखिम", range: "0.90 से कम" },
  { label: "मध्यम जोखिम", range: "0.90 – 0.99" },
  { label: "ज़्यादा जोखिम", range: "1.00 और ऊपर" },
];

const WOMEN = [
  { label: "कम जोखिम", range: "0.80 से कम" },
  { label: "मध्यम जोखिम", range: "0.80 – 0.84" },
  { label: "ज़्यादा जोखिम", range: "0.85 और ऊपर" },
];

export default function WHRInfoHi() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            कमर-कूल्हा अनुपात (WHR) क्या होता है?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            वज़न और BMI तो ज़्यादातर लोग जानते हैं, पर WHR बताता है कि शरीर की
            चर्बी जमा कहाँ है — और भारतीय शरीर के लिए अक्सर यही ज़्यादा ईमानदार
            संकेत है। इसे निकालना आसान है: कमर की माप को कूल्हे की माप से भाग
            दीजिए। जैसे कमर 80 cm और कूल्हा 90 cm हो, तो WHR = 80/90 = 0.89।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                यह नंबर इतना ज़रूरी क्यों है?
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">पेट के आसपास जमा चर्बी (सेब जैसी बनावट) दिल की बीमारी, टाइप 2 डायबिटीज़, हाई कोलेस्ट्रॉल और हाई बीपी से सबसे ज़्यादा जुड़ी होती है।</li>
                <li className="pl-2">कूल्हों और जाँघों पर जमा चर्बी (नाशपाती जैसी बनावट) का जोखिम उतना नहीं होता।</li>
                <li className="pl-2">भारत में नॉर्मल वज़न पर भी बड़ी कमर बहुत आम है — वज़न ठीक दिखता है, पर पेट की चर्बी अंदर से जोखिम बढ़ा रही होती है। WHR इसे पकड़ लेता है।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                WHR बनाम BMI
              </h3>
              <p className="text-[#57534E]">BMI सिर्फ़ वज़न और हाइट की तुलना करता है — वह यह नहीं देखता कि वज़न मसल का है या चर्बी का, और चर्बी बैठी कहाँ है। जिम जाने वाले का BMI ऊँचा हो सकता है पर चर्बी कम, और नॉर्मल BMI वाले के पेट पर जोखिम वाली चर्बी हो सकती है। इसीलिए डॉक्टर दोनों नंबर साथ देखते हैं। अपनी हाइट की सेहतमंद वज़न रेंज <a href="/hi/ideal-weight-calculator" className="underline">आदर्श वज़न कैलकुलेटर (हिंदी)</a> पर देखिए।</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                माप लेने का सही तरीक़ा
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">सुबह, खाने से पहले मापना सबसे अच्छा है।</li>
                <li className="pl-2">कमर: नाभि के ठीक ऊपर, साँस सामान्य छोड़कर, पेट अंदर खींचे बिना।</li>
                <li className="pl-2">कूल्हा: जहाँ कूल्हे सबसे चौड़े हैं, टेप ज़मीन के समानांतर।</li>
                <li className="pl-2">हर बार एक ही जगह और एक ही तरीक़े से मापिए — महीने दर महीने बदलाव ही असली जानकारी है।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                अगर अनुपात ऊँचा निकले तो?
              </h3>
              <p className="text-[#57534E]">घबराने की नहीं, योजना बनाने की बात है। पेट की चर्बी सही तरीक़े से बनी योजना पर अच्छा जवाब देती है — नींद, खान-पान, रोज़ की वॉक और स्ट्रेंथ एक्सरसाइज़, और जहाँ ज़रूरत हो वहाँ डॉक्टर की देखरेख में इलाज। पहला कदम: ये नंबर लेकर किसी क्वालिफ़ाइड डॉक्टर से बात कीजिए, ताकि वजह (हॉर्मोन, इंसुलिन, थायरॉइड) की जाँच हो सके।</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">पुरुषों के लिए (WHO)</h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {MEN.map((x) => (
                  <div key={x.range} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{x.label}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">{x.range}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#1F302B]/10 rounded-2xl bg-white mt-8">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">महिलाओं के लिए (WHO)</h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10">
                {WOMEN.map((x) => (
                  <div key={x.range} className="flex justify-between items-center gap-4 p-4">
                    <span className="font-bold text-[#1F302B] text-sm">{x.label}</span>
                    <span className="flex-none font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded">{x.range}</span>
                  </div>
                ))}
                <p className="p-4 text-sm text-[#57534E]">
                  उदाहरण: 0.82 का अनुपात महिलाओं में बीच वाली रेंज में आता है —
                  इमरजेंसी नहीं, पर ध्यान देने लायक।
                </p>
              </div>
            </div>

            {/* formula */}
            <div className="w-full bg-background rounded-2xl p-6 mt-10">
              <h3 className="font-bold text-[#1F302B] text-base mb-6">फ़ॉर्मूला:</h3>
              <p className="font-serif text-base text-[#1F302B] mb-8">
                <span className="font-bold tracking-tight">WHR</span> = कमर की माप (cm) {"÷"} कूल्हे की माप (cm)
              </p>
              <div className="text-[#1F302B] text-base font-light border-t border-[#1F302B]/10 pt-8">
                <span className="font-medium mr-2">उदाहरण:</span>
                कमर 92 cm, कूल्हा 112 cm
                <p className="font-serif mt-1">= 92 / 112 = <strong>0.82</strong></p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          स्रोत: WHO, Waist circumference and waist-hip ratio: report of a WHO
          expert consultation (2008)। यह पेज सामान्य जानकारी है, मेडिकल सलाह
          नहीं।
        </p>

      </div>
    </section>
  );
}
