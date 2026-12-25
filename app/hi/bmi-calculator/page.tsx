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
  description: "70 kg और 1.70 m पर BMI 24.2 है — भारतीय कट-ऑफ़ से ओवरवेट, जबकि वेस्टर्न चार्ट इसे नॉर्मल कहते हैं। हाइट और वज़न डालें और भारतीय कट-ऑफ़ (ओवरवेट 23 से) पर अपना BMI जानें।",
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
