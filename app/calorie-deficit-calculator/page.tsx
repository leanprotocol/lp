import Footer from "@/components/footer";
import { Header } from "@/components/header";
import CalorieDeficitCalculator from "@/components/calorie-deficit-calculator/calorie-deficit-calculator";
import CalorieDeficitInfo from "@/components/calorie-deficit-calculator/calorie-deficit-info";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/calorie-deficit-calculator" },
  title: "Calorie Deficit Calculator India: Your Daily Calorie Target | Lean Protocol",
  description: "A 70 kg, 170 cm man of 30 maintains at about 2,224 kcal a day; a 500 kcal gap puts the day at 1,724. Enter age, height, weight and activity to get your maintenance calories and a sensible target below them.",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <CalorieDeficitCalculator/>
      <CalorieDeficitInfo/>
      <Footer/>
    </section>
  );
}
