import Footer from "@/components/footer";
import { Header } from "@/components/header";
import ChapterFour from "@/components/course/chapter-four";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/course/why-am-i-not-losing-weight" },
  title: "Why Am I Not Losing Weight on a GLP-1 Medicine? | Lean Protocol",
  description: "Common reasons weight loss is slow on semaglutide or tirzepatide, what the research says, and what to raise with your doctor. Chapter 4 of the free GLP master class.",
  openGraph: {
    images: ["/course/thumbs/chapter-04.webp"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <ChapterFour/>
      <Footer/>
    </section>
  );
}
