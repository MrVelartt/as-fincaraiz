import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Projects from "@/components/Projects";
import Simulator from "@/components/Simulator";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Projects />
      <Simulator />
      <CTASection />
      <Footer />
    </main>
  );
}
