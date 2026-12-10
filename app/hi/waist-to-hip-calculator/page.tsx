import Footer from "@/components/footer";
import { Header } from "@/components/header";
import WHRCalculatorHi from "@/components/waist-to-hip-calculator/whr-calculator-hi";
import WHRInfoHi from "@/components/waist-to-hip-calculator/whr-info-hi";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/hi/waist-to-hip-calculator",
    languages: {
      "en-IN": "https://www.leanprotocol.in/waist-to-hip-calculator",
      "hi-IN": "https://www.leanprotocol.in/hi/waist-to-hip-calculator",
    },
  },
  title: "कमर-कूल्हा अनुपात (WHR) कैलकुलेटर हिंदी में: पुरुष और महिला | Lean Protocol",
  description: "मुफ़्त कमर-कूल्हा अनुपात कैलकुलेटर हिंदी में: कमर और कूल्हे की माप cm में डालें और WHO कट-ऑफ़ के हिसाब से जानें कि पेट की चर्बी आपकी सेहत के लिए क्या कहती है।",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section lang="hi">
      <Header/>
      <WHRCalculatorHi/>
      <WHRInfoHi/>
      <Footer/>
    </section>
  );
}
