import Footer from "@/components/footer";
import { Header } from "@/components/header";
import ChapterThree from "@/components/course/chapter-three";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/course/how-much-weight-can-you-lose" },
  title: "How Much Weight Can You Lose on a GLP-1 Medicine? | Lean Protocol",
  description: "What the research shows about weight loss on semaglutide and tirzepatide at 1, 3 and 6 months, and why results differ from person to person. Chapter 3 of the free GLP master class.",
  openGraph: {
    images: ["/course/thumbs/chapter-03.webp"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <ChapterThree/>
      <Footer/>
    </section>
  );
}
