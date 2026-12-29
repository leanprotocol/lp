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
  title: "हाइट के हिसाब से वज़न कितना होना चाहिए? 145–190 cm चार्ट | Lean Protocol",
  description: "168 cm के लिए सेहतमंद वज़न 52–65 किलो है, 162 cm के लिए 49–60। अपनी हाइट cm या फ़ीट में डालें और एशियाई-भारतीय BMI कट-ऑफ़ पर अपनी रेंज देखें — 145 से 190 cm तक हर cm का चार्ट साथ में।",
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
      name: "हाइट के हिसाब से वज़न कितना होना चाहिए?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "162 cm हाइट के लिए सेहतमंद वज़न 49 से 60 किलो है, 168 cm के लिए 52 से 65 किलो, और 174 cm के लिए 56 से 69 किलो। इस पेज की टेबल में 145 से 190 cm तक, हर cm का जवाब है।",
      },
    },
    {
      "@type": "Question",
      name: "168 cm हाइट के लिए कितना वज़न होना चाहिए?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "168 cm (5 फ़ीट 6 इंच) के लिए सेहतमंद रेंज 52 से 65 किलो है — एशियाई-भारतीय BMI कट-ऑफ़ 18.5–22.9 के हिसाब से।",
      },
    },
    {
      "@type": "Question",
      name: "सेहतमंद वज़न की रेंज कैसे निकाली जाती है?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "सेहतमंद रेंज = आपकी हाइट (मीटर में) का वर्ग, जिसे नीचे की तरफ़ 18.5 से और ऊपर की तरफ़ 22.9 से गुणा किया जाता है। ये एशियाई-भारतीय कट-ऑफ़ हैं — भारतीय वयस्कों के लिए ओवरवेट की लाइन BMI 25 नहीं, BMI 23 पर है।",
      },
    },
    {
      "@type": "Question",
      name: "क्या उम्र से आदर्श वज़न बदलता है?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "सेहतमंद रेंज उम्र से नहीं बदलती, लेकिन चालीस के बाद बिना एक्सरसाइज़ के मसल घटने लगती है। बड़ी उम्र में रेंज के ऊपरी हिस्से में रहना और हफ़्ते में दो बार स्ट्रेंथ एक्सरसाइज़ करना, नीचे के आँकड़े के पीछे भागने से बेहतर है।",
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
      <IdealWeightCalculatorHi/>
      <IdealWeightInfoHi/>
      <Footer/>
    </section>
  );
}
