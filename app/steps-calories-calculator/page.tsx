import Footer from "@/components/footer";
import { Header } from "@/components/header";
import StepsCaloriesCalculator from "@/components/steps-calories/steps-calories-calculator";
import StepsCaloriesInfo from "@/components/steps-calories/steps-calories-info";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/steps-calories-calculator" },
  title: "Calories Burned Walking 10,000 Steps: Calculator by Weight | Lean Protocol",
  description: "A 70 kg adult burns about 350 kcal in 10,000 steps; 60 kg burns 300, 80 kg burns 400. Enter your weight, steps and pace for your number - with a chart from 1,000 to 15,000 steps.",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many calories do 10,000 steps burn?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A 70 kg adult burns roughly 350 kcal in 10,000 steps at an average pace. At 60 kg it is about 300 kcal and at 80 kg about 400 - roughly 0.5 kcal per kilo of body weight for every 1,000 steps.",
      },
    },
    {
      "@type": "Question",
      name: "How many kilometres is 10,000 steps?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Roughly 7 to 8 km for most adults, depending on stride length - about an hour and a half of walking spread across the day.",
      },
    },
    {
      "@type": "Question",
      name: "How many steps does it take to lose 1 kg?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A kilogram of body fat holds about 7,700 kcal. At 70 kg body weight, 10,000 daily steps add up to that in about three weeks on paper - in practice bodies adapt, so walking works best alongside a sensible calorie deficit rather than instead of one.",
      },
    },
  ],
};

export default function Page() {
  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header/>
      <StepsCaloriesCalculator/>
      <StepsCaloriesInfo/>
      <Footer/>
    </section>
  );
}
