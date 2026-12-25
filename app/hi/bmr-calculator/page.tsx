import Footer from "@/components/footer";
import { Header } from "@/components/header";
import BMRCalculatorHi from "@/components/bmr-calculator/bmr-calculator-hi";
import BMRInfoHi from "@/components/bmr-calculator/bmr-info-hi";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/hi/bmr-calculator",
    languages: {
      "en-IN": "https://www.leanprotocol.in/bmr-calculator",
      "hi-IN": "https://www.leanprotocol.in/hi/bmr-calculator",
    },
  },
  title: "BMR कैलकुलेटर हिंदी में: रोज़ की कैलोरी ज़रूरत निकालें | Lean Protocol",
  description: "70 kg, 170 cm, 30 साल के पुरुष का BMR क़रीब 1,618 कैलोरी है। अपनी उम्र, हाइट और वज़न डालें और जानें आपका शरीर आराम में कितनी कैलोरी जलाता है — मुफ़्त, हिंदी में।",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section lang="hi">
      <Header/>
      <BMRCalculatorHi/>
      <BMRInfoHi/>
      <Footer/>
    </section>
  );
}
