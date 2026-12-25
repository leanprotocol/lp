"use client";

/**
 * The searchable protein chart on /hi/protein-in-indian-foods - the Hindi
 * version of protein-foods-table.tsx. Figures are clinical copy, identical
 * to the English chart (Indian Food Composition Tables 2017, NIN) - change
 * both charts together, and have a dietitian confirm any change. The `en`
 * field exists so the search box also matches English typing ("paneer").
 */

import { useState } from "react";

type Food = {
  name: string;
  en: string;
  cat: string;
  portion: string;
  perPortion: string;
  per100: string;
};

const CATS = ["सभी", "दाल और फलियाँ", "दूध और अंडे", "मीट और मछली", "अनाज और रोटी", "मेवे और बीज", "सब्ज़ियाँ", "पैकेज्ड और अन्य"];

const FOODS: Food[] = [
  { name: "सोया चंक्स", en: "soya chunks", cat: "दाल और फलियाँ", portion: "30 g सूखे", perPortion: "16 g", per100: "52 g" },
  { name: "साबुत सोयाबीन", en: "soya bean", cat: "दाल और फलियाँ", portion: "30 g सूखे", perPortion: "11 g", per100: "37 g" },
  { name: "मूंग दाल", en: "moong dal", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखी दाल से", perPortion: "7 g", per100: "24 g" },
  { name: "मसूर दाल", en: "masoor dal", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखी दाल से", perPortion: "7 g", per100: "24 g" },
  { name: "उड़द दाल", en: "urad dal", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखी दाल से", perPortion: "7 g", per100: "24 g" },
  { name: "तूर (अरहर) दाल", en: "tur arhar dal", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखी दाल से", perPortion: "7 g", per100: "22 g" },
  { name: "साबुत हरी मूंग", en: "whole moong", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखी से", perPortion: "7 g", per100: "22 g" },
  { name: "चना दाल", en: "chana dal", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखी दाल से", perPortion: "6 g", per100: "21 g" },
  { name: "काला चना", en: "kala chana", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखे से", perPortion: "6 g", per100: "20 g" },
  { name: "राजमा", en: "rajma", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखे से", perPortion: "6 g", per100: "20 g" },
  { name: "काबुली चना", en: "kabuli chana chole", cat: "दाल और फलियाँ", portion: "1 कटोरी, 30 g सूखे से", perPortion: "6 g", per100: "19 g" },
  { name: "बेसन", en: "besan", cat: "दाल और फलियाँ", portion: "2 बड़े चम्मच, 20 g", perPortion: "4 g", per100: "22 g" },
  { name: "सत्तू", en: "sattu", cat: "दाल और फलियाँ", portion: "2 बड़े चम्मच, 25 g", perPortion: "5 g", per100: "20 g" },
  { name: "अंकुरित मूंग (स्प्राउट्स)", en: "moong sprouts", cat: "दाल और फलियाँ", portion: "1 कटोरी, 50 g", perPortion: "4 g", per100: "7 g" },
  { name: "भुना चना", en: "roasted chana", cat: "दाल और फलियाँ", portion: "एक मुट्ठी, 30 g", perPortion: "7 g", per100: "22 g" },

  { name: "पनीर", en: "paneer", cat: "दूध और अंडे", portion: "100 g", perPortion: "19 g", per100: "19 g" },
  { name: "टोफ़ू (सोया पनीर)", en: "tofu", cat: "दूध और अंडे", portion: "100 g", perPortion: "17 g", per100: "17 g" },
  { name: "अंडा (पूरा)", en: "egg", cat: "दूध और अंडे", portion: "1 अंडा", perPortion: "6 g", per100: "13 g" },
  { name: "अंडे की सफ़ेदी", en: "egg white", cat: "दूध और अंडे", portion: "1 सफ़ेदी", perPortion: "3.5 g", per100: "11 g" },
  { name: "दूध (टोन्ड)", en: "milk", cat: "दूध और अंडे", portion: "1 गिलास, 250 ml", perPortion: "8 g", per100: "3 g" },
  { name: "दही", en: "curd dahi", cat: "दूध और अंडे", portion: "1 कटोरी, 150 g", perPortion: "5 g", per100: "3 g" },
  { name: "चीज़ (प्रोसेस्ड)", en: "cheese", cat: "दूध और अंडे", portion: "1 स्लाइस, 20 g", perPortion: "4 g", per100: "20 g" },
  { name: "छाछ", en: "buttermilk chaas", cat: "दूध और अंडे", portion: "1 गिलास, 250 ml", perPortion: "2 g", per100: "1 g" },

  { name: "चिकन", en: "chicken", cat: "मीट और मछली", portion: "100 g, कच्चा", perPortion: "22 g", per100: "22 g" },
  { name: "मटन", en: "mutton", cat: "मीट और मछली", portion: "100 g, कच्चा", perPortion: "20 g", per100: "20 g" },
  { name: "मछली (रोहू)", en: "fish rohu", cat: "मीट और मछली", portion: "100 g, कच्ची", perPortion: "20 g", per100: "20 g" },
  { name: "झींगा", en: "prawns", cat: "मीट और मछली", portion: "100 g, कच्चा", perPortion: "19 g", per100: "19 g" },

  { name: "गेहूँ का आटा", en: "atta roti", cat: "अनाज और रोटी", portion: "1 रोटी, 30 g आटे से", perPortion: "3 g", per100: "11 g" },
  { name: "चावल", en: "rice", cat: "अनाज और रोटी", portion: "1 कटोरी, 50 g सूखे से", perPortion: "4 g", per100: "7 g" },
  { name: "पोहा", en: "poha", cat: "अनाज और रोटी", portion: "1 प्लेट, 60 g सूखे से", perPortion: "4 g", per100: "7 g" },
  { name: "सूजी (रवा)", en: "suji rava upma", cat: "अनाज और रोटी", portion: "1 कटोरी उपमा, 50 g से", perPortion: "5 g", per100: "10 g" },
  { name: "ओट्स", en: "oats", cat: "अनाज और रोटी", portion: "1 बाउल, 40 g सूखे से", perPortion: "5 g", per100: "13 g" },
  { name: "बाजरा", en: "bajra", cat: "अनाज और रोटी", portion: "1 भाकरी, 40 g से", perPortion: "4 g", per100: "11 g" },
  { name: "ज्वार", en: "jowar", cat: "अनाज और रोटी", portion: "1 भाकरी, 40 g से", perPortion: "4 g", per100: "10 g" },
  { name: "रागी", en: "ragi", cat: "अनाज और रोटी", portion: "1 रोटी, 30 g से", perPortion: "2 g", per100: "7 g" },
  { name: "ब्रेड", en: "bread", cat: "अनाज और रोटी", portion: "2 स्लाइस", perPortion: "5 g", per100: "8 g" },

  { name: "मूंगफली", en: "peanuts", cat: "मेवे और बीज", portion: "एक छोटी मुट्ठी, 30 g", perPortion: "7 g", per100: "24 g" },
  { name: "बादाम", en: "almonds", cat: "मेवे और बीज", portion: "10 बादाम, 12 g", perPortion: "2.5 g", per100: "21 g" },
  { name: "पिस्ता", en: "pista", cat: "मेवे और बीज", portion: "25 दाने, 15 g", perPortion: "3 g", per100: "20 g" },
  { name: "काजू", en: "cashew kaju", cat: "मेवे और बीज", portion: "10 काजू, 15 g", perPortion: "3 g", per100: "18 g" },
  { name: "अखरोट", en: "walnut", cat: "मेवे और बीज", portion: "4 टुकड़े, 15 g", perPortion: "2 g", per100: "15 g" },
  { name: "तिल", en: "til sesame", cat: "मेवे और बीज", portion: "1 बड़ा चम्मच, 10 g", perPortion: "2 g", per100: "18 g" },
  { name: "अलसी", en: "flaxseed alsi", cat: "मेवे और बीज", portion: "1 बड़ा चम्मच, 10 g", perPortion: "2 g", per100: "18 g" },
  { name: "चिया सीड्स", en: "chia seeds", cat: "मेवे और बीज", portion: "1 बड़ा चम्मच, 10 g", perPortion: "2 g", per100: "17 g" },
  { name: "कद्दू के बीज", en: "pumpkin seeds", cat: "मेवे और बीज", portion: "1 बड़ा चम्मच, 10 g", perPortion: "2 g", per100: "24 g" },

  { name: "हरी मटर", en: "green peas matar", cat: "सब्ज़ियाँ", portion: "1 कटोरी, 80 g", perPortion: "6 g", per100: "7 g" },
  { name: "मशरूम", en: "mushroom", cat: "सब्ज़ियाँ", portion: "1 कटोरी, 100 g", perPortion: "3 g", per100: "3 g" },
  { name: "ब्रोकली", en: "broccoli", cat: "सब्ज़ियाँ", portion: "1 कटोरी, 100 g", perPortion: "3 g", per100: "3 g" },
  { name: "स्वीट कॉर्न", en: "sweet corn", cat: "सब्ज़ियाँ", portion: "1 कटोरी, 100 g", perPortion: "3 g", per100: "3 g" },
  { name: "पालक", en: "spinach palak", cat: "सब्ज़ियाँ", portion: "1 कटोरी पकी हुई", perPortion: "2 g", per100: "2 g" },
  { name: "फूलगोभी", en: "cauliflower gobi", cat: "सब्ज़ियाँ", portion: "1 कटोरी, 100 g", perPortion: "2 g", per100: "2 g" },
  { name: "आलू", en: "potato aloo", cat: "सब्ज़ियाँ", portion: "1 मीडियम", perPortion: "2 g", per100: "2 g" },

  { name: "व्हे प्रोटीन पाउडर", en: "whey protein", cat: "पैकेज्ड और अन्य", portion: "1 स्कूप, 30 g", perPortion: "24 g", per100: "80 g" },
  { name: "पीनट बटर", en: "peanut butter", cat: "पैकेज्ड और अन्य", portion: "1 बड़ा चम्मच, 15 g", perPortion: "4 g", per100: "25 g" },
  { name: "सोया मिल्क", en: "soya milk", cat: "पैकेज्ड और अन्य", portion: "1 गिलास, 250 ml", perPortion: "7 g", per100: "3 g" },
];

export default function ProteinFoodsTableHi() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("सभी");

  const needle = q.trim().toLowerCase();
  const shown = FOODS.filter(
    (f) =>
      (cat === "सभी" || f.cat === cat) &&
      (f.name.includes(q.trim()) || f.en.includes(needle))
  );

  return (
    <section className="w-full bg-background py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="m-0 text-[12.5px] font-bold tracking-[0.16em] text-[#1F302B]">
          भारतीय खाने में प्रोटीन: पूरा चार्ट
        </h1>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          हर कटोरी, रोटी और गिलास,
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-4">
          प्रोटीन के ग्राम में गिना हुआ।
        </p>
        <a href="/protein-in-indian-foods" className="inline-block mb-8 text-sm font-bold text-[#5B746F] underline">Read this chart in English</a>

        <div className="flex flex-col md:flex-row gap-4 md:items-center mb-6">
          <input
            type="text"
            placeholder="खोजें, जैसे पनीर या dal"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="खाना खोजें"
            className="w-full md:max-w-sm rounded-xl border border-[#1F302B]/20 bg-white px-4 py-3 text-[#1F302B] outline-none focus:border-[#1F302B]"
          />
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={
                  "px-3 py-2 rounded-full text-xs font-bold transition-colors " +
                  (cat === c ? "bg-[#1F302B] text-white" : "bg-[#1F302B]/5 text-[#1F302B]")
                }
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-[#1F302B]/10 rounded-2xl bg-white overflow-hidden">
          <div className="hidden sm:grid grid-cols-12 gap-4 bg-[#1F302B] text-white px-4 py-3 text-xs font-bold uppercase tracking-wider">
            <span className="col-span-5">खाना</span>
            <span className="col-span-4">रोज़ का पोर्शन</span>
            <span className="col-span-2 text-right">प्रोटीन</span>
            <span className="col-span-1 text-right">/100 g</span>
          </div>
          <div className="divide-y divide-[#1F302B]/10">
            {shown.map((f) => (
              <div key={f.name} className="grid grid-cols-2 sm:grid-cols-12 gap-2 sm:gap-4 px-4 py-3 items-center">
                <span className="col-span-2 sm:col-span-5 font-bold text-[#1F302B] text-sm">{f.name}</span>
                <span className="sm:col-span-4 text-[#57534E] text-sm">{f.portion}</span>
                <span className="sm:col-span-2 sm:text-right font-mono text-[#5B746F] text-sm bg-[#1F302B]/5 px-2 py-1 rounded justify-self-start sm:justify-self-end">{f.perPortion}</span>
                <span className="hidden sm:block sm:col-span-1 text-right text-[#57534E] text-sm">{f.per100}</span>
              </div>
            ))}
            {shown.length === 0 && (
              <p className="p-6 text-[#57534E] text-sm">इस खोज से कोई खाना नहीं मिला। कोई आसान शब्द आज़माएँ, जैसे दाल या अंडा।</p>
            )}
          </div>
        </div>

        <p className="text-sm text-[#57534E] mt-6">
          Indian Food Composition Tables 2017 (National Institute of Nutrition)
          से राउंड किए गए आँकड़े। जहाँ लिखा न हो वहाँ कच्चे वज़न के हिसाब से, इसलिए
          पके हुए पोर्शन अनुमान हैं; पैकेज्ड चीज़ें ब्रांड के हिसाब से बदलती हैं,
          इसलिए लेबल देखें। यह पेज सामान्य जानकारी है, मेडिकल सलाह नहीं।
        </p>
      </div>
    </section>
  );
}
