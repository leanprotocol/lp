import Footer from "@/components/footer";
import { Header } from "@/components/header";
import IdealWeightCalculator from "@/components/ideal-weight-calculator/ideal-weight-calculator";
import IdealWeightInfo from "@/components/ideal-weight-calculator/ideal-weight-info";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/ideal-weight-calculator",
    languages: {
      "en-IN": "https://www.leanprotocol.in/ideal-weight-calculator",
      "hi-IN": "https://www.leanprotocol.in/hi/ideal-weight-calculator",
    },
  },
  title: "Ideal Weight for Your Height: 145–190 cm Chart & Calculator | Lean Protocol",
  description: "A healthy weight for 168 cm is 52-65 kg; for 162 cm, 49-60 kg. Enter your height in cm or feet and get your range by the Asian-Indian BMI cut-offs - with a chart for every cm from 145 to 190.",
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
      name: "What is the ideal weight for your height?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A healthy weight for 162 cm is 49 to 60 kg, for 168 cm it is 52 to 65 kg, and for 174 cm it is 56 to 69 kg, by the Asian-Indian BMI cut-offs. The table on this page covers every centimetre from 145 to 190.",
      },
    },
    {
      "@type": "Question",
      name: "What is a healthy weight for 168 cm (5 ft 6 in)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For Indian adults, the healthy range for 168 cm is 52 to 65 kg, using the Asian-Indian BMI range of 18.5 to 22.9.",
      },
    },
    {
      "@type": "Question",
      name: "How is the healthy weight range worked out?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your height in metres, squared, multiplied by 18.5 at the low end and 22.9 at the high end. Those are the Asian-Indian cut-offs: Indian adults develop visceral fat and insulin resistance at lower body weights, so the overweight line sits at BMI 23, not 25.",
      },
    },
    {
      "@type": "Question",
      name: "Does age change your ideal weight?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The healthy range itself does not change with age, but from the forties onward people lose muscle unless they train. For older adults, holding the higher end of the range with regular strength exercise is usually better than chasing the lower end.",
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
      <IdealWeightCalculator/>
      <IdealWeightInfo/>
      <Footer/>
    </section>
  );
}
