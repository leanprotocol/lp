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
  title: "Ideal Weight Calculator India: Healthy Weight for Your Height | Lean Protocol",
  description: "Free ideal weight calculator for Indian adults. Enter your height in cm or feet and get your healthy weight range by the Asian-Indian BMI cut-offs, plus the weight where overweight begins.",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <IdealWeightCalculator/>
      <IdealWeightInfo/>
      <Footer/>
    </section>
  );
}
