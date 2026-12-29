import Footer from "@/components/footer";
import { Header } from "@/components/header";
import WeightByAgeInfoHi from "@/components/weight-by-age/weight-by-age-info-hi";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/hi/weight-chart-by-age",
    languages: {
      "en-IN": "https://www.leanprotocol.in/weight-chart-by-age",
      "hi-IN": "https://www.leanprotocol.in/hi/weight-chart-by-age",
    },
  },
  title: "उम्र के हिसाब से वज़न कितना होना चाहिए? चार्ट (किलो में) | Lean Protocol",
  description: "25 हो या 55 — एक ही हाइट की सेहतमंद रेंज एक ही रहती है: 162 cm पर 49–60 किलो, 168 cm पर 52–65। उम्र से बदलती है मसल, रेंज नहीं। पूरा चार्ट और हर उम्र की सलाह अंदर।",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "उम्र के हिसाब से वज़न कितना होना चाहिए?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "18 साल के बाद सेहतमंद वज़न उम्र से नहीं, हाइट से तय होता है: 162 cm पर 49 से 60 किलो, 168 cm पर 52 से 65 किलो, 174 cm पर 56 से 69 किलो — हर वयस्क उम्र में, एशियाई-भारतीय BMI कट-ऑफ़ के हिसाब से।",
      },
    },
    {
      "@type": "Question",
      name: "क्या 40 के बाद सेहतमंद वज़न की रेंज बदल जाती है?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "रेंज वही रहती है, लेकिन चालीस के बाद बिना एक्सरसाइज़ के मसल घटने लगती है। बड़ी उम्र में रेंज के ऊपरी हिस्से में रहना और हफ़्ते में दो बार स्ट्रेंथ एक्सरसाइज़ करना बेहतर है।",
      },
    },
    {
      "@type": "Question",
      name: "क्या बच्चों और किशोरों के लिए उम्र के हिसाब से वज़न चार्ट होता है?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "एक फ़िक्स रेंज वाला नहीं। 18 से कम उम्र में सेहतमंद वज़न ग्रोथ के साथ बदलता है, इसलिए डॉक्टर ग्रोथ-पर्सेंटाइल चार्ट इस्तेमाल करते हैं। यह चार्ट वयस्कों के लिए है।",
      },
    },
  ],
};

export default function Page() {
  return (
    <section lang="hi">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header/>
      <WeightByAgeInfoHi/>
      <Footer/>
    </section>
  );
}
