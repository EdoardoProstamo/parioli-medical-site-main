import { SERVICES } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import servizio1 from "@/assets/servizio1.jpg";
import servizio2 from "@/assets/servizio2.jpg";
import servizio3 from "@/assets/servizio3.jpg";
import servizio4 from "@/assets/servizio4.jpg";
import servizio5 from "@/assets/servizio5.jpg";

const serviceImages: Record<string, string> = {
  servizio1,
  servizio2,
  servizio3,
  servizio4,
  servizio5,
};

export function ServicesSection() {
  const displayedServices = SERVICES.slice(0, 3);

  return (
    <section className="py-16 lg:py-24 bg-background" id="servizi">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            I Nostri Servizi
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Prestazioni mediche complete
          </h2>
          <p className="text-muted-foreground text-lg">
            Offriamo una vasta gamma di servizi medici per prenderci cura della tua salute in modo completo e professionale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayedServices.map((service, index) => (
            <article
              key={service.id}
              className={`group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 animate-slide-up animate-delay-${(index + 1) * 100}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={serviceImages[service.image]}
                  alt={`${service.title} - servizio offerto dallo Studio Medico Parioli`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="ctaOutline" size="lg" asChild>
            <a href="/servizi">
              Vedi Tutti i Servizi
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
