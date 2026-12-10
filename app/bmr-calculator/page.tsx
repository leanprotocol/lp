import ToolsCalculator from "@/components/tools-calculator";
import BMRInfo from "@/components/bmr-calculator/bmr-info";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/bmr-calculator",
    languages: {
      "en-IN": "https://www.leanprotocol.in/bmr-calculator",
      "hi-IN": "https://www.leanprotocol.in/hi/bmr-calculator",
    },
  },
  title: "BMR Calculator India: Daily Calories to Lose Weight | Lean Protocol",
  description: "Free BMR calculator for Indian adults in kg and cm. See the calories your body burns at rest and your daily target to lose weight safely, using the Mifflin-St Jeor formula. Instant result, no sign-up.",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <ToolsCalculator defaultTab={1} />
      <BMRInfo/>
      <Footer/>
    </section>
  );
}