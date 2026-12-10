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
  description: "मुफ़्त प्रोटीन कैलकुलेटर हिंदी में: वज़न और लक्ष्य डालें और जानें रोज़ कितने ग्राम प्रोटीन चाहिए — वज़न बनाए रखने, घटाने या मसल बनाने के लिए, भारतीय (ICMR-NIN) मानकों पर।",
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
