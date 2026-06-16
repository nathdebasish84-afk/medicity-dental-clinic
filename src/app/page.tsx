import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import ImplantShowcase from "@/components/sections/ImplantShowcase";
import Specialists from "@/components/sections/Specialists";
import Testimonials from "@/components/sections/Testimonials";
import TreatmentProcess from "@/components/sections/TreatmentProcess";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <ImplantShowcase />
      <TreatmentProcess />
      <Specialists />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
