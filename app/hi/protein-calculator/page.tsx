import Footer from "@/components/footer";
import { Header } from "@/components/header";
import ProteinCalculatorHi from "@/components/protein-calculator/protein-calculator-hi";
import ProteinInfoHi from "@/components/protein-calculator/protein-info-hi";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/hi/protein-calculator",
    languages: {
      "en-IN": "https://www.leanprotocol.in/protein-calculator",
      "hi-IN": "https://www.leanprotocol.in/hi/protein-calculator",
    },
  },
  title: "प्रोटीन कैलकुलेटर हिंदी में: रोज़ कितना प्रोटीन चाहिए? | Lean Protocol",
  description: "60 kg वज़न पर रोज़ 50–60 ग्राम प्रोटीन चाहिए, वज़न घटाते समय 72–96 ग्राम। अपना वज़न और लक्ष्य डालें और ICMR-NIN मानकों पर रोज़ की प्रोटीन ज़रूरत जानें — हिंदी में।",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section lang="hi">
      <Header/>
      <ProteinCalculatorHi/>
      <ProteinInfoHi/>
      <Footer/>
    </section>
  );
}
