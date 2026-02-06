import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = `${SITE_CONFIG.name} | Studio Medico Roma Parioli`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", 
        `${SITE_CONFIG.name} - Studio medico a Roma Parioli. Visite specialistiche, check-up, consulenze mediche e certificazioni. Prenota al ${SITE_CONFIG.phoneDisplay}.`
      );
    }
  }, []);

  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <HowWeWorkSection />
      <ReviewsSection />
      <ContactSection />
    </Layout>
  );
};

export default Index;
