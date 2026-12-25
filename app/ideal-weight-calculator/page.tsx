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
  description: "A healthy weight for 168 cm is 52-65 kg; for 162 cm, 49-60 kg. Enter your height in cm or feet and get your range by the Asian-Indian BMI cut-offs - with a chart for every cm from 145 to 190.",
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
