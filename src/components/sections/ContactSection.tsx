import { SITE_CONFIG } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, ExternalLink } from "lucide-react";
import ctaImage from "@/assets/cta.jpg";

export function ContactSection() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden" id="contatti">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${ctaImage})` }}
      >
        <div className="absolute inset-0 bg-foreground/85"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-4">
            Contattaci
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-background mb-6">
            Prenota la tua visita oggi
          </h2>
          <p className="text-lg text-background/80 mb-8">
            Il nostro team è a tua disposizione per rispondere a qualsiasi domanda e fissare un appuntamento.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Button variant="cta" size="xl" asChild>
              <a href={`tel:${SITE_CONFIG.phone}`}>
                <Phone className="w-5 h-5" />
                Chiama Ora: {SITE_CONFIG.phoneDisplay}
              </a>
            </Button>
          </div>

          <div className="bg-background/10 backdrop-blur-sm rounded-xl p-6 inline-block">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-background">
              <MapPin className="w-6 h-6 text-primary shrink-0" />
              <div className="text-center sm:text-left">
                <p className="font-medium">{SITE_CONFIG.address}</p>
                <p className="text-background/70">{SITE_CONFIG.cap} {SITE_CONFIG.city} ({SITE_CONFIG.province}), {SITE_CONFIG.country}</p>
              </div>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-background text-foreground rounded-lg font-medium hover:bg-background/90 transition-colors"
              >
                Apri su Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 text-background/70">
            <p className="font-medium text-background mb-2">Orari di apertura</p>
            <p>{SITE_CONFIG.hours}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
