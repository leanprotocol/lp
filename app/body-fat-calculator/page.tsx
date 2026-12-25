import Footer from "@/components/footer";
import { Header } from "@/components/header";
import BodyFatCalculator from "@/components/body-fat-calculator/body-fat-calculator";
import BodyFatInfo from "@/components/body-fat-calculator/body-fat-info";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/body-fat-calculator" },
  title: "Body Fat Calculator India: Tape-Measure (US Navy) Method | Lean Protocol",
  description: "An average body fat is 18-24% for men and 25-31% for women. Estimate yours with just a measuring tape - neck, waist and height (US Navy method) - with the ACE category bands and how to measure right.",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <BodyFatCalculator/>
      <BodyFatInfo/>
      <Footer/>
    </section>
  );
}
