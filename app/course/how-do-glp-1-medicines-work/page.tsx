import Footer from "@/components/footer";
import { Header } from "@/components/header";
import ChapterTwo from "@/components/course/chapter-two";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.leanprotocol.in/course/how-do-glp-1-medicines-work" },
  title: "How Do GLP-1 Medicines Work for Weight Loss? | Lean Protocol",
  description: "How semaglutide and tirzepatide reduce appetite, what large trials show about their safety, and who should not take them. Chapter 2 of the free GLP master class.",
  openGraph: {
    images: ["/course/thumbs/chapter-02.webp"],
  },
}

export default function Page() {
  return (
    <section>
      <Header/>
      <ChapterTwo/>
      <Footer/>
    </section>
  );
}
