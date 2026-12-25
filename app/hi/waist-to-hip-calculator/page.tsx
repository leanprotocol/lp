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
  description: "पुरुषों में 0.90 और महिलाओं में 0.85 से ऊपर का कमर-कूल्हा अनुपात पेट के मोटापे की निशानी है। कमर और कूल्हे की माप cm में डालें और WHO कट-ऑफ़ पर अपना अनुपात जानें — मुफ़्त, हिंदी में।",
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
