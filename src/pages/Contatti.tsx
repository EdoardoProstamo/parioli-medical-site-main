import { Layout } from "@/components/layout/Layout";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { useEffect } from "react";

const Contatti = () => {
  useEffect(() => {
    document.title = `Contatti | ${SITE_CONFIG.name} - Studio Medico Roma Parioli`;
  }, []);

  return (
    <Layout>
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4 animate-fade-in">
              Contatti
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 animate-fade-in animate-delay-100">
              Dove trovarci
            </h1>
            <p className="text-lg text-muted-foreground animate-fade-in animate-delay-200">
              Siamo situati nel cuore di Roma Parioli. Contattaci per prenotare una visita o per qualsiasi informazione.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <article className="bg-card rounded-xl p-8 shadow-card animate-slide-up">
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-3">Indirizzo</h2>
              <p className="text-muted-foreground mb-4">
                {SITE_CONFIG.address}<br />
                {SITE_CONFIG.cap} {SITE_CONFIG.city} ({SITE_CONFIG.province})<br />
                {SITE_CONFIG.country}
              </p>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                Apri su Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </article>

            <article className="bg-card rounded-xl p-8 shadow-card animate-slide-up animate-delay-100">
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-6">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-3">Telefono</h2>
              <p className="text-muted-foreground mb-4">
                Chiamaci per prenotare un appuntamento o per richiedere informazioni.
              </p>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </article>

            <article className="bg-card rounded-xl p-8 shadow-card animate-slide-up animate-delay-200">
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-3">Orari</h2>
              <p className="text-muted-foreground">
                {SITE_CONFIG.hours}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
            Prenota la tua visita
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Il nostro team è a tua disposizione per rispondere a qualsiasi domanda.
          </p>
          <Button variant="secondary" size="xl" asChild>
            <a href={`tel:${SITE_CONFIG.phone}`}>
              <Phone className="w-5 h-5" />
              Chiama Ora: {SITE_CONFIG.phoneDisplay}
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Contatti;
