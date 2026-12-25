/**
 * The Hindi explanation under the chart on /hi/protein-in-indian-foods.
 * Clinical copy - figures match the chart above, the English page and
 * /hi/protein-calculator. Have a dietitian confirm any change.
 */

export default function ProteinFoodsInfoHi() {
  return (
    <section className="w-full bg-white py-20 px-4 md:px-8 border-t border-[#1F302B]/10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1F302B] mb-6">
            भारतीय खाने में असल में कितना प्रोटीन होता है?
          </h2>
          <p className="text-[#57534E] text-lg leading-relaxed">
            ज़्यादातर भारतीय थाली अनाज पर टिकी होती है, जिसमें कुछ प्रोटीन तो
            होता है पर अकेले काफ़ी नहीं। ऊपर का चार्ट दिखाता है कि ग्राम असल में
            कहाँ हैं — रोज़ के पोर्शन के हिसाब से — ताकि आप अपनी रसोई का खाना
            बदले बिना अपने रोज़ के टार्गेट तक पहुँच सकें।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-[#1F302B]/10 pt-12">

          {/* left */}
          <div className="lg:col-span-7 space-y-12">

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                सबसे ज़्यादा प्रोटीन किस भारतीय खाने में है?
              </h3>
              <p className="text-[#57534E]">Per 100 g के हिसाब से सोया सबसे आगे है: सोया चंक्स में क़रीब 52 g और साबुत सोयाबीन में क़रीब 37 g। रोज़ के खानों में मूंगफली और दालें 20 से 24 g per 100 g (कच्ची) के आसपास हैं, पनीर और चिकन 19 से 22 g के आसपास। व्हे पाउडर per 100 g में इनसे ऊपर है, पर उसका नॉर्मल पोर्शन 30 g का एक स्कूप ही होता है। ईमानदार तुलना हमेशा उस पोर्शन की है जो आप सच में खाते हैं: एक कटोरी दाल से क़रीब 7 g, 100 g पनीर से 19 g।</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                क्या दाल-रोटी से काफ़ी प्रोटीन मिल जाता है?
              </h3>
              <p className="text-[#57534E]">दो रोटियों से क़रीब 6 g और एक कटोरी दाल से क़रीब 7 g मिलता है, यानी क्लासिक थाली में क़रीब 13 g। ज़्यादातर वयस्कों के लिए एक मुख्य खाने में 25 से 30 g होना चाहिए, तो दाल-रोटी अकेले आधे रास्ते तक ही पहुँचाती है। कमी आसानी से पूरी होती है: एक कटोरी दही (5 g) और 50 g पनीर (9 g) जोड़ें, या दो अंडे (12 g), या दाल की जगह सोया चंक्स (30 g सूखे से 16 g)।</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                शाकाहारी लोग रोज़ का टार्गेट कैसे पूरा करें
              </h3>
              <ul className="space-y-3 text-[#57534E] list-disc pl-5 marker:text-[#1F302B]/30">
                <li className="pl-2">हर खाने में अनाज के साथ दाल रखें: दोनों मिलकर वे अमीनो एसिड पूरे करते हैं जो अकेले में अधूरे रहते हैं।</li>
                <li className="pl-2">दूध-दही से काम लें: दूध, दही और पनीर उन खानों में प्रोटीन जोड़ते हैं जो वरना ज़्यादातर कार्बोहाइड्रेट होते।</li>
                <li className="pl-2">हफ़्ते में एक सोया चीज़ ज़रूर रखें: चंक्स, साबुत सोयाबीन या टोफ़ू — रुपये के हिसाब से सबसे मज़बूत शाकाहारी स्रोत।</li>
                <li className="pl-2">बिस्कुट की जगह भुना चना या मूंगफली: एक मुट्ठी में 7 g, बिस्कुट में लगभग कुछ नहीं।</li>
                <li className="pl-2">पूरे दिन में बाँटें: शरीर 25 से 30 g per खाना बेहतर इस्तेमाल करता है, एक बड़े डिनर से नहीं।</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#1F302B]">
                दिन में कितना प्रोटीन चाहिए?
              </h3>
              <p className="text-[#57534E]">यह आपके वज़न और लक्ष्य पर निर्भर करता है। सेहत बनाए रखने के लिए भारतीय मानक क़रीब 0.83 g per kg (शरीर के वज़न पर) रोज़ है; वज़न घटाते हुए मसल बचाने के लिए स्टडीज़ 1.2 से 1.6 g per kg इस्तेमाल करती हैं। हमारा <a href="/hi/protein-calculator" className="underline">प्रोटीन कैलकुलेटर</a> इसे आपके निजी रोज़ के ग्राम में बदल देता है, और <a href="/hi/ideal-weight-calculator" className="underline">आदर्श वज़न कैलकुलेटर</a> वह सेहतमंद रेंज दिखाता है जिस पर यह आँकड़ा टिका है।</p>
            </div>

          </div>

          {/* right */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F302B]/10 rounded-2xl bg-white">
              <div className="bg-[#1F302B] p-6 text-white rounded-t-2xl">
                <h3 className="font-serif text-xl">
                  57 g तक पहुँचता एक शाकाहारी दिन
                </h3>
              </div>
              <div className="divide-y divide-[#1F302B]/10 text-sm">
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]"><strong className="text-[#1F302B]">नाश्ता:</strong> बेसन चीला (2) दही के साथ</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">13 g</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]"><strong className="text-[#1F302B]">लंच:</strong> 2 रोटी, दाल, 1 कटोरी दही</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">18 g</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]"><strong className="text-[#1F302B]">स्नैक:</strong> भुना चना, 1 गिलास दूध</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">15 g</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4">
                  <span className="text-[#57534E]"><strong className="text-[#1F302B]">डिनर:</strong> चावल के साथ राजमा, सलाद</span>
                  <span className="flex-none font-mono text-[#5B746F] bg-[#1F302B]/5 px-2 py-1 rounded">11 g</span>
                </div>
                <div className="flex justify-between items-center gap-4 p-4 bg-[#1F302B]/5">
                  <span className="font-bold text-[#1F302B]">दिन का कुल</span>
                  <span className="flex-none font-mono text-[#1F302B] font-bold px-2 py-1">57 g</span>
                </div>
                <p className="p-4 text-[#57534E]">
                  क़रीब 57 से 68 kg वज़न के लिए, वज़न बनाए रखने के स्तर पर सही।
                  वज़न घटाते समय टार्गेट बढ़ जाता है, इसलिए आमतौर पर पनीर या सोया
                  की एक चीज़ और जुड़ती है।
                </p>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-12 border-t border-[#1F302B]/10 pt-8 text-sm leading-relaxed text-[#57534E]">
          स्रोत: Indian Food Composition Tables 2017 (National Institute of
          Nutrition)। ICMR-NIN, Nutrient Requirements for Indians (2020)।
          Leidy and others, The role of protein in weight loss and maintenance,
          American Journal of Clinical Nutrition (2015)। यह पेज सामान्य जानकारी
          है, मेडिकल सलाह नहीं।
        </p>

      </div>
    </section>
  );
}
