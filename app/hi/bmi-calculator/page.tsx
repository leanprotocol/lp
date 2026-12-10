import Footer from "@/components/footer";
import { Header } from "@/components/header";
import BMICalculatorHi from "@/components/bmi-calculator/bmi-calculator-hi";
import BMIInfoHi from "@/components/bmi-calculator/bmi-info-hi";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/hi/bmi-calculator",
    languages: {
      "en-IN": "https://www.leanprotocol.in/bmi-calculator",
      "hi-IN": "https://www.leanprotocol.in/hi/bmi-calculator",
    },
  },
  title: "BMI कैलकुलेटर हिंदी में: भारतीय वयस्कों के लिए | Lean Protocol",
  description: "मुफ़्त BMI कैलकुलेटर हिंदी में: हाइट और वज़न डालें और एशियाई-भारतीय कट-ऑफ़ (ओवरवेट 23 से, ओबीस 25 से) के हिसाब से जानें कि आपका BMI क्या कहता है।",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section lang="hi">
      <Header/>
      <BMICalculatorHi/>
      <BMIInfoHi/>
      <Footer/>
    </section>
  );
}
