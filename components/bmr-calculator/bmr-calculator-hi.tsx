"use client";

/**
 * The Hindi BMR calculator on /hi/bmr-calculator.
 * Mifflin-St Jeor, same formula and activity multipliers as the English
 * calculator (content/tools.ts ACTIVITIES) - clinical figures, change both
 * together.
 */

import { useState } from "react";

const ACTIVITIES: Array<[string, number]> = [
  ["लगभग कोई एक्सरसाइज़ नहीं", 1.2],
  ["हल्की एक्टिविटी (हफ़्ते में 1-3 दिन)", 1.375],
  ["मीडियम एक्टिविटी (3-5 दिन)", 1.55],
  ["काफ़ी एक्टिव (6-7 दिन)", 1.725],
  ["एथलीट (दिन में दो बार ट्रेनिंग)", 1.9],
];

export default function BMRCalculatorHi() {
  const [sex, setSex] = useState<"m" | "f">("m");
  const [age, setAge] = useState("");
  const [cm, setCm] = useState("");
  const [kg, setKg] = useState("");
  const [act, setAct] = useState(0);

  const a = parseFloat(age);
  const h = parseFloat(cm);
  const w = parseFloat(kg);
  const valid =
    !isNaN(a) && a >= 18 && a <= 100 &&
    !isNaN(h) && h >= 120 && h <= 220 &&
    !isNaN(w) && w >= 30 && w <= 250;
  const bmr = valid ? 10 * w + 6.25 * h - 5 * a + (sex === "m" ? 5 : -161) : 0;
  const tdee = valid ? bmr * ACTIVITIES[act][1] : 0;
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
          मुफ़्त BMR कैलकुलेटर हिंदी में — किलो और cm में
        </h1>
        <a href="/bmr-calculator" className="inline-block mt-3 text-sm font-bold text-[#5B746F] underline">
          Read this page in English
        </a>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          आपका शरीर आराम में भी
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          कैलोरी जलाता रहता है।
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
            <input type="number" inputMode="numeric" placeholder="उम्र (साल में)" value={age}
              onChange={(e) => setAge(e.target.value)} className={inputCls} aria-label="उम्र साल में" />
            <input type="number" inputMode="decimal" placeholder="हाइट cm में, जैसे 165" value={cm}
              onChange={(e) => setCm(e.target.value)} className={inputCls} aria-label="हाइट सेंटीमीटर में" />
            <input type="number" inputMode="decimal" placeholder="वज़न किलो में, जैसे 70" value={kg}
              onChange={(e) => setKg(e.target.value)} className={inputCls} aria-label="वज़न किलो में" />
            <div>
              <label htmlFor="act-hi" className="block font-bold text-[#1F302B] mb-2 text-sm">रोज़ की एक्टिविटी</label>
              <select id="act-hi" value={act} onChange={(e) => setAct(parseInt(e.target.value))} className={inputCls}>
                {ACTIVITIES.map((x, i) => (
                  <option key={x[0]} value={i}>{x[0]}</option>
                ))}
              </select>
            </div>
          </div>

          {/* result card */}
          <div className="bg-[#1F302B] rounded-2xl p-6 md:p-8 text-white">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-4">
              आपका नतीजा
            </span>
            {valid ? (
              <>
                <p className="text-sm text-white/70">BMR — आराम की कैलोरी</p>
                <p className="font-serif text-5xl mb-5">{r(bmr)} <span className="text-2xl">kcal/दिन</span></p>
                <p className="text-sm text-white/70">रोज़ की कुल ज़रूरत (एक्टिविटी के साथ)</p>
                <p className="font-serif text-4xl mb-6">{r(tdee)} <span className="text-xl">kcal/दिन</span></p>
                <div className="space-y-2 text-sm text-white/80 border-t border-white/15 pt-5">
                  <p>
                    इतनी कैलोरी पर आपका वज़न जहाँ है वहीं रहता है। वज़न घटाने के
                    लिए आम तौर पर इससे कुछ सौ कैलोरी कम खाई जाती है — पर कोई भी
                    डेफ़िसिट डॉक्टर या डाइटीशियन के साथ तय करें, वरना मसल घटती
                    है।
                  </p>
                </div>
              </>
            ) : (
              <p className="text-white/70 text-lg">
                उम्र, हाइट और वज़न डालें — BMR और रोज़ की कैलोरी ज़रूरत यहाँ
                दिखेगी।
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
