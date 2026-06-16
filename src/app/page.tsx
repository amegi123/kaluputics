import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Materials from "@/components/Materials";
import Gallery from "@/components/Gallery";
import Impact from "@/components/Impact";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Materials />
        <Gallery />
        <Impact />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
