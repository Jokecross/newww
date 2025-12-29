import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/landing/Hero";
import Comparison from "@/components/landing/Comparison";
import Stepper from "@/components/landing/Stepper";
import Features from "@/components/landing/Features";
import DarkSection from "@/components/landing/DarkSection";
import Pricing from "@/components/landing/Pricing";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Comparison />
        <Stepper />
        <Features />
        <DarkSection />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
