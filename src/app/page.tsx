import type { Metadata } from "next";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title:
    "Mohamed Shehata | Arabic Calligrapher & Graphic Designer — Brand Identity Expert",
  description:
    "Mohamed Shehata is an Arabic calligrapher and graphic designer specializing in hand-crafted Arabic script, brand identity, logo design, and visual identity systems for businesses and entrepreneurs.",
};

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <PortfolioSection />
      <ServicesSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
