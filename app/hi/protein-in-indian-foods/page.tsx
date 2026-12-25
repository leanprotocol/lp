import Footer from "@/components/footer";
import { Header } from "@/components/header";
import ProteinFoodsTableHi from "@/components/protein-foods/protein-foods-table-hi";
import ProteinFoodsInfoHi from "@/components/protein-foods/protein-foods-info-hi";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/hi/protein-in-indian-foods",
    languages: {
      "en-IN": "https://www.leanprotocol.in/protein-in-indian-foods",
      "hi-IN": "https://www.leanprotocol.in/hi/protein-in-indian-foods",
    },
  },
  title: "किस खाने में कितना प्रोटीन? 55 भारतीय चीज़ों का चार्ट | Lean Protocol",
  description: "1 कटोरी दाल में 7 ग्राम प्रोटीन, 1 अंडे में 6, 100 g पनीर में 19। दाल, दूध, अंडा, चिकन समेत 55 भारतीय खानों का प्रोटीन चार्ट — हर रोज़ के पोर्शन और per 100 g के हिसाब से, खोज और फ़िल्टर के साथ।",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section lang="hi">
      <Header/>
      <ProteinFoodsTableHi/>
      <ProteinFoodsInfoHi/>
      <Footer/>
    </section>
  );
}
