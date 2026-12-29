import Footer from "@/components/footer";
import { Header } from "@/components/header";
import ProteinFoodsTable from "@/components/protein-foods/protein-foods-table";
import ProteinFoodsInfo from "@/components/protein-foods/protein-foods-info";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.leanprotocol.in/protein-in-indian-foods",
    languages: {
      "en-IN": "https://www.leanprotocol.in/protein-in-indian-foods",
      "hi-IN": "https://www.leanprotocol.in/hi/protein-in-indian-foods",
    },
  },
  title: "Protein in Indian Foods: Dal, Paneer, Roti + 50 More (Chart) | Lean Protocol",
  description: "How much protein is in dal, paneer, roti, rice, eggs, chicken and 50+ Indian foods, per portion and per 100 g, rounded from the Indian Food Composition Tables. With your daily target.",
  openGraph: {
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <ProteinFoodsTable/>
      <ProteinFoodsInfo/>
      <Footer/>
    </section>
  );
}
