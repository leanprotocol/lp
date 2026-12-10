"use client";

/**
 * The Hindi waist-to-hip ratio calculator on /hi/waist-to-hip-calculator.
 * Same WHO cut-offs as the English page (content/tools.ts whr):
 * men: under 0.90 / 0.90-0.99 / 1.00+; women: under 0.80 / 0.80-0.84 / 0.85+.
 * Clinical figures, change both together.
 */

import { useState } from "react";

export default function WHRCalculatorHi() {
  const [sex, setSex] = useState<"m" | "f">("m");
  const [waist, setWaist] = useState("");
  const [hip, setHip] = useState("");

  const w = parseFloat(waist);
  const h = parseFloat(hip);
  const valid = !isNaN(w) && !isNaN(h) && w >= 40 && w <= 200 && h >= 50 && h <= 220;
  const ratio = valid ? w / h : 0;

  const band = !valid
    ? null
    : sex === "m"
      ? ratio < 0.9
        ? 0
        : ratio < 1.0
          ? 1
          : 2
      : ratio < 0.8
        ? 0
        : ratio < 0.85
          ? 1
          : 2;

  const BANDS = [
    {
      name: "कम जोखिम",
      color: "#C8D9A7",
      note: "चर्बी का बँटवारा कम जोखिम वाली रेंज में है। वज़न बदलने पर इस पर नज़र रखते रहिए।",
    },
    {
      name: "मध्यम जोखिम",
      color: "#C9A84C",
      note: "चर्बी कमर के आसपास जमा हो रही है। भारतीय शरीर में यही पैटर्न मेटाबॉलिक बीमारियों से सबसे ज़्यादा जुड़ा है।",
    },
    {
      name: "ज़्यादा जोखिम",
      color: "#C85A42",
      note: "ऊँचा अनुपात पेट की काफ़ी चर्बी का संकेत है, जो कुल वज़न से ज़्यादा बड़ा जोखिम है। ये नंबर किसी डॉक्टर को दिखाइए।",
    },
  ];

  const inputCls =
    "w-full rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-lg text-[#1F302B] outline-none focus:border-[#1F302B]";
  const pill = (on: boolean) =>
    "px-4 py-2 rounded-full text-sm font-bold transition-colors " +
    (on ? "bg-[#1F302B] text-white" : "bg-[#1F302B]/5 text-[#1F302B]");

  return (
    <section className="w-full bg-background py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="m-0 text-[13px] font-bold tracking-[0.08em] text-[#1F302B]">
          मुफ़्त कमर-कूल्हा अनुपात कैलकुलेटर — पुरुषों और महिलाओं के लिए
        </h1>
        <a href="/waist-to-hip-calculator" className="inline-block mt-3 text-sm font-bold text-[#5B746F] underline">
          Read this page in English
        </a>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          वज़न से ज़्यादा यह मायने रखता है
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          कि चर्बी बैठी कहाँ है।
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* input card */}
          <div className="bg-white border border-[#1F302B]/10 rounded-2xl p-6 md:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#1F302B]">आप हैं</span>
              <div className="flex gap-2">
                <button type="button" onClick={() => setSex("m")} className={pill(sex === "m")}>पुरुष</button>
                <button type="button" onClick={() => setSex("f")} className={pill(sex === "f")}>महिला</button>
              </div>
            </div>
            <input type="number" inputMode="decimal" placeholder="कमर की माप cm में, जैसे 85" value={waist}
              onChange={(e) => setWaist(e.target.value)} className={inputCls} aria-label="कमर की माप सेंटीमीटर में" />
            <input type="number" inputMode="decimal" placeholder="कूल्हे की माप cm में, जैसे 100" value={hip}
              onChange={(e) => setHip(e.target.value)} className={inputCls} aria-label="कूल्हे की माप सेंटीमीटर में" />
            <p className="text-sm text-[#57534E] leading-relaxed">
              कमर: नाभि के ठीक ऊपर, जहाँ कमर सबसे पतली है — पेट अंदर खींचे
              बिना। कूल्हा: जहाँ कूल्हे सबसे चौड़े हैं। दोनों माप एक ही यूनिट
              (cm) में लीजिए।
            </p>
          </div>

          {/* result card */}
          <div className="bg-[#1F302B] rounded-2xl p-6 md:p-8 text-white">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-4">
              आपका अनुपात
            </span>
            {valid && band !== null ? (
              <>
                <p className="font-serif text-5xl mb-4">{ratio.toFixed(2)}</p>
                <span
                  className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-5"
                  style={{ backgroundColor: BANDS[band].color, color: "#1F302B" }}
                >
                  {BANDS[band].name}
                </span>
                <div className="space-y-2 text-sm text-white/80 border-t border-white/15 pt-5">
                  <p>{BANDS[band].note}</p>
                  <p>
                    WHO के हिसाब से {sex === "m" ? "पुरुषों में 0.90" : "महिलाओं में 0.85"} या
                    उससे ऊपर का अनुपात पेट के मोटापे की निशानी है।
                  </p>
                </div>
              </>
            ) : (
              <p className="text-white/70 text-lg">
                कमर और कूल्हे की माप डालें — आपका अनुपात और उसका मतलब यहाँ
                दिखेगा।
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
