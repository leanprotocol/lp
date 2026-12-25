import Footer from "@/components/footer";
import { Header } from "@/components/header";
import IdealWeightCalculatorHi from "@/components/ideal-weight-calculator/ideal-weight-calculator-hi";
import IdealWeightInfoHi from "@/components/ideal-weight-calculator/ideal-weight-info-hi";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/hi/ideal-weight-calculator",
    languages: {
      "en-IN": "https://www.leanprotocol.in/ideal-weight-calculator",
      "hi-IN": "https://www.leanprotocol.in/hi/ideal-weight-calculator",
    },
  },
  title: "हाइट के हिसाब से वज़न कितना होना चाहिए? आदर्श वज़न कैलकुलेटर | Lean Protocol",
  description: "168 cm के लिए सेहतमंद वज़न 52–65 किलो है, 162 cm के लिए 49–60। अपनी हाइट cm या फ़ीट में डालें और एशियाई-भारतीय BMI कट-ऑफ़ पर अपनी रेंज देखें — 145 से 190 cm तक हर cm का चार्ट साथ में।",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section lang="hi">
      <Header/>
      <IdealWeightCalculatorHi/>
      <IdealWeightInfoHi/>
      <Footer/>
    </section>
  );
}
