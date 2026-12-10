"use client";

/**
 * The searchable protein chart on /protein-in-indian-foods.
 *
 * Figures are clinical copy: rounded from the Indian Food Composition Tables
 * 2017 (National Institute of Nutrition) for raw foods; packaged foods vary by
 * brand. The 11 foods also shown on /protein-calculator use the same figures
 * (components/protein-calculator/protein-info.tsx) - change all places
 * together, and have a dietitian confirm any change.
 */

import { useState } from "react";

type Food = {
  name: string;
  cat: string;
  portion: string;
  perPortion: string;
  per100: string;
};

const CATS = ["All", "Dals & legumes", "Dairy & eggs", "Meat & fish", "Grains & breads", "Nuts & seeds", "Vegetables", "Packaged & other"];

const FOODS: Food[] = [
  { name: "Soya chunks", cat: "Dals & legumes", portion: "30 g dry", perPortion: "16 g", per100: "52 g" },
  { name: "Soya bean, whole", cat: "Dals & legumes", portion: "30 g dry", perPortion: "11 g", per100: "37 g" },
  { name: "Moong dal", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "7 g", per100: "24 g" },
  { name: "Masoor dal", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "7 g", per100: "24 g" },
  { name: "Urad dal", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "7 g", per100: "24 g" },
  { name: "Tur (arhar) dal", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "7 g", per100: "22 g" },
  { name: "Moong, whole green", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "7 g", per100: "22 g" },
  { name: "Chana dal", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "6 g", per100: "21 g" },
  { name: "Kala chana", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "6 g", per100: "20 g" },
  { name: "Rajma", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "6 g", per100: "20 g" },
  { name: "Kabuli chana", cat: "Dals & legumes", portion: "1 katori, from 30 g dry", perPortion: "6 g", per100: "19 g" },
  { name: "Besan", cat: "Dals & legumes", portion: "2 tbsp, 20 g", perPortion: "4 g", per100: "22 g" },
  { name: "Sattu", cat: "Dals & legumes", portion: "2 tbsp, 25 g", perPortion: "5 g", per100: "20 g" },
  { name: "Moong sprouts", cat: "Dals & legumes", portion: "1 katori, 50 g", perPortion: "4 g", per100: "7 g" },
  { name: "Roasted chana", cat: "Dals & legumes", portion: "a handful, 30 g", perPortion: "7 g", per100: "22 g" },

  { name: "Paneer", cat: "Dairy & eggs", portion: "100 g", perPortion: "19 g", per100: "19 g" },
  { name: "Tofu (soya paneer)", cat: "Dairy & eggs", portion: "100 g", perPortion: "17 g", per100: "17 g" },
  { name: "Egg, whole", cat: "Dairy & eggs", portion: "1 egg", perPortion: "6 g", per100: "13 g" },
  { name: "Egg white", cat: "Dairy & eggs", portion: "1 egg white", perPortion: "3.5 g", per100: "11 g" },
  { name: "Milk, toned", cat: "Dairy & eggs", portion: "1 glass, 250 ml", perPortion: "8 g", per100: "3 g" },
  { name: "Curd", cat: "Dairy & eggs", portion: "1 katori, 150 g", perPortion: "5 g", per100: "3 g" },
  { name: "Cheese, processed", cat: "Dairy & eggs", portion: "1 slice, 20 g", perPortion: "4 g", per100: "20 g" },
  { name: "Buttermilk (chaas)", cat: "Dairy & eggs", portion: "1 glass, 250 ml", perPortion: "2 g", per100: "1 g" },

  { name: "Chicken", cat: "Meat & fish", portion: "100 g, uncooked", perPortion: "22 g", per100: "22 g" },
  { name: "Mutton", cat: "Meat & fish", portion: "100 g, uncooked", perPortion: "20 g", per100: "20 g" },
  { name: "Fish (rohu)", cat: "Meat & fish", portion: "100 g, uncooked", perPortion: "20 g", per100: "20 g" },
  { name: "Prawns", cat: "Meat & fish", portion: "100 g, uncooked", perPortion: "19 g", per100: "19 g" },

  { name: "Wheat atta", cat: "Grains & breads", portion: "1 roti, from 30 g atta", perPortion: "3 g", per100: "11 g" },
  { name: "Rice", cat: "Grains & breads", portion: "1 katori, from 50 g dry", perPortion: "4 g", per100: "7 g" },
  { name: "Poha", cat: "Grains & breads", portion: "1 plate, from 60 g dry", perPortion: "4 g", per100: "7 g" },
  { name: "Suji (rava)", cat: "Grains & breads", portion: "1 katori upma, from 50 g dry", perPortion: "5 g", per100: "10 g" },
  { name: "Oats", cat: "Grains & breads", portion: "1 bowl, from 40 g dry", perPortion: "5 g", per100: "13 g" },
  { name: "Bajra", cat: "Grains & breads", portion: "1 bhakri, from 40 g", perPortion: "4 g", per100: "11 g" },
  { name: "Jowar", cat: "Grains & breads", portion: "1 bhakri, from 40 g", perPortion: "4 g", per100: "10 g" },
  { name: "Ragi", cat: "Grains & breads", portion: "1 roti, from 30 g", perPortion: "2 g", per100: "7 g" },
  { name: "Bread", cat: "Grains & breads", portion: "2 slices", perPortion: "5 g", per100: "8 g" },

  { name: "Peanuts", cat: "Nuts & seeds", portion: "a small handful, 30 g", perPortion: "7 g", per100: "24 g" },
  { name: "Almonds", cat: "Nuts & seeds", portion: "10 almonds, 12 g", perPortion: "2.5 g", per100: "21 g" },
  { name: "Pista", cat: "Nuts & seeds", portion: "25 pieces, 15 g", perPortion: "3 g", per100: "20 g" },
  { name: "Cashew", cat: "Nuts & seeds", portion: "10 pieces, 15 g", perPortion: "3 g", per100: "18 g" },
  { name: "Walnut", cat: "Nuts & seeds", portion: "4 halves, 15 g", perPortion: "2 g", per100: "15 g" },
  { name: "Til (sesame)", cat: "Nuts & seeds", portion: "1 tbsp, 10 g", perPortion: "2 g", per100: "18 g" },
  { name: "Flaxseed", cat: "Nuts & seeds", portion: "1 tbsp, 10 g", perPortion: "2 g", per100: "18 g" },
  { name: "Chia seeds", cat: "Nuts & seeds", portion: "1 tbsp, 10 g", perPortion: "2 g", per100: "17 g" },
  { name: "Pumpkin seeds", cat: "Nuts & seeds", portion: "1 tbsp, 10 g", perPortion: "2 g", per100: "24 g" },

  { name: "Green peas", cat: "Vegetables", portion: "1 katori, 80 g", perPortion: "6 g", per100: "7 g" },
  { name: "Mushroom", cat: "Vegetables", portion: "1 katori, 100 g", perPortion: "3 g", per100: "3 g" },
  { name: "Broccoli", cat: "Vegetables", portion: "1 katori, 100 g", perPortion: "3 g", per100: "3 g" },
  { name: "Sweet corn", cat: "Vegetables", portion: "1 katori, 100 g", perPortion: "3 g", per100: "3 g" },
  { name: "Spinach (palak)", cat: "Vegetables", portion: "1 katori cooked", perPortion: "2 g", per100: "2 g" },
  { name: "Cauliflower", cat: "Vegetables", portion: "1 katori, 100 g", perPortion: "2 g", per100: "2 g" },
  { name: "Potato", cat: "Vegetables", portion: "1 medium", perPortion: "2 g", per100: "2 g" },

  { name: "Whey protein powder", cat: "Packaged & other", portion: "1 scoop, 30 g", perPortion: "24 g", per100: "80 g" },
  { name: "Peanut butter", cat: "Packaged & other", portion: "1 tbsp, 15 g", perPortion: "4 g", per100: "25 g" },
  { name: "Soya milk", cat: "Packaged & other", portion: "1 glass, 250 ml", perPortion: "7 g", per100: "3 g" },
];

export default function ProteinFoodsTable() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const shown = FOODS.filter(
    (f) =>
      (cat === "All" || f.cat === cat) &&
      f.name.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <section className="w-full bg-background py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="m-0 text-[12.5px] font-bold tracking-[0.16em] text-[#1F302B]">
          PROTEIN IN INDIAN FOODS: THE FULL CHART
        </h1>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] mt-4 mb-2">
          Every katori, roti and glass,
        </p>
        <p className="font-serif text-4xl md:text-5xl text-[#1F302B] italic mb-10">
          counted in grams of protein.
        </p>

        <div className="flex flex-col md:flex-row gap-4 md:items-center mb-6">
          <input
            type="text"
            placeholder="Search a food, e.g. paneer"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search a food"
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
            <span className="col-span-5">Food</span>
            <span className="col-span-4">Everyday portion</span>
            <span className="col-span-2 text-right">Protein</span>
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
              <p className="p-6 text-[#57534E] text-sm">No food matches that search. Try a simpler word, like dal or egg.</p>
            )}
          </div>
        </div>

        <p className="text-sm text-[#57534E] mt-6">
          Rounded from the Indian Food Composition Tables 2017 (National
          Institute of Nutrition). Raw weights unless said otherwise, so cooked
          portions are estimates; packaged foods vary by brand, so check the
          label. This page is general information and is not medical advice.
        </p>
      </div>
    </section>
  );
}
