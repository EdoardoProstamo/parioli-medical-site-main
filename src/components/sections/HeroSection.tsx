import { SITE_CONFIG } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero.jpg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-5rem)] py-12 lg:py-0">
          <div className="order-2 lg:order-1 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              {SITE_CONFIG.category} a Roma Parioli
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight mb-6">
              La tua salute,<br />
              <span className="text-primary">la nostra priorità</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl mb-8">
              Presso lo {SITE_CONFIG.name} troverai un team di professionisti dedicato al tuo benessere. 
              Offriamo visite specialistiche, check-up e consulenze mediche in un ambiente moderno e accogliente.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="lg" asChild>
                <a href={`tel:${SITE_CONFIG.phone}`}>
                  <Phone className="w-5 h-5" />
                  Prenota una Visita
                </a>
              </Button>
              <Button variant="ctaOutline" size="lg" asChild>
                <a href="/servizi">
                  I Nostri Servizi
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="text-2xl font-bold text-foreground">15+</p>
                  <p className="text-sm text-muted-foreground">Anni di esperienza</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">5000+</p>
                  <p className="text-sm text-muted-foreground">Pazienti soddisfatti</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">10+</p>
                  <p className="text-sm text-muted-foreground">Specializzazioni</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 animate-fade-in animate-delay-200">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl"></div>
              <img
                src={heroImage}
                alt="Interno dello Studio Medico Parioli - reception moderna e accogliente con arredi professionali"
                className="w-full h-auto rounded-2xl shadow-soft object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
