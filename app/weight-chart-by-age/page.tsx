import Footer from "@/components/footer";
import { Header } from "@/components/header";
import WeightByAgeInfo from "@/components/weight-by-age/weight-by-age-info";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/weight-chart-by-age",
    languages: {
      "en-IN": "https://www.leanprotocol.in/weight-chart-by-age",
      "hi-IN": "https://www.leanprotocol.in/hi/weight-chart-by-age",
    },
  },
  title: "Weight Chart by Age for Indian Adults (18 to 60+, in kg) | Lean Protocol",
  description: "The healthy range at 25 and at 55 is the same for the same height: 49-60 kg at 162 cm, 52-65 kg at 168 cm. What changes with age is muscle, not the range - chart and age-wise guidance inside.",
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
      name: "How much should I weigh for my age?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "After 18, a healthy weight is set by your height, not your age: 49 to 60 kg at 162 cm, 52 to 65 kg at 168 cm, and 56 to 69 kg at 174 cm - at any adult age, by the Asian-Indian BMI cut-offs.",
      },
    },
    {
      "@type": "Question",
      name: "Does the healthy weight range change after 40?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The range itself stays the same, but from the forties onward people lose muscle unless they train. For older adults, holding the higher end of the range with regular strength exercise is usually better than chasing the lower end.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a weight chart by age for children and teenagers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not a single-range one. Under 18, healthy weight moves with growth, and paediatricians use growth-percentile charts instead. This chart is for adults.",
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
      <WeightByAgeInfo/>
      <Footer/>
    </section>
  );
}
