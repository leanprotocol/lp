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
  description: "मुफ़्त BMR कैलकुलेटर हिंदी में: उम्र, हाइट और वज़न डालें और जानें आपका शरीर आराम में कितनी कैलोरी जलाता है, और वज़न घटाने के लिए रोज़ कितनी कैलोरी चाहिए।",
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
