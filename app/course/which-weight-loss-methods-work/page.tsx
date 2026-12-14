import Footer from "@/components/footer";
import { Header } from "@/components/header";
import ChapterOne from "@/components/course/chapter-one";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/course/which-weight-loss-methods-work" },
  title: "Which Weight-Loss Methods Actually Work? | Lean Protocol",
  description: "Diet and lifestyle change, supplements, prescription medicines and surgery compared: what each achieves on average in studies, and who each one suits. Chapter 1 of the free GLP master class.",
  openGraph: {
    images: ["/course/thumbs/chapter-01.webp"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <ChapterOne/>
      <Footer/>
    </section>
  );
}
