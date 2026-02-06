import { Layout } from "@/components/layout/Layout";
import { SERVICES, SITE_CONFIG } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import servizio1 from "@/assets/servizio1.jpg";
import servizio2 from "@/assets/servizio2.jpg";
import servizio3 from "@/assets/servizio3.jpg";
import servizio4 from "@/assets/servizio4.jpg";
import servizio5 from "@/assets/servizio5.jpg";
import { useEffect } from "react";

const serviceImages: Record<string, string> = {
  servizio1,
  servizio2,
  servizio3,
  servizio4,
  servizio5,
};

const Servizi = () => {
  useEffect(() => {
    document.title = `Servizi | ${SITE_CONFIG.name} - Studio Medico Roma Parioli`;
  }, []);

  return (
    <Layout>
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4 animate-fade-in">
              I Nostri Servizi
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 animate-fade-in animate-delay-100">
              Prestazioni mediche complete
            </h1>
            <p className="text-lg text-muted-foreground animate-fade-in animate-delay-200">
              Presso lo {SITE_CONFIG.name} offriamo una vasta gamma di servizi medici, 
              dalla prevenzione alla diagnosi, sempre con la massima professionalità e attenzione al paziente.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:gap-12">
            {SERVICES.map((service, index) => (
              <article
                key={service.id}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                } animate-slide-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-card">
                    <img
                      src={serviceImages[service.image]}
                      alt={`${service.title} - servizio offerto dallo Studio Medico Parioli Roma`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    {service.description}
                  </p>
                  <Button variant="cta" asChild>
                    <a href={`tel:${SITE_CONFIG.phone}`}>
                      <Phone className="w-4 h-4" />
                      Prenota Ora
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
            Hai bisogno di una visita?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Contattaci per prenotare un appuntamento. Il nostro team è pronto ad accoglierti.
          </p>
          <Button variant="secondary" size="xl" asChild>
            <a href={`tel:${SITE_CONFIG.phone}`}>
              <Phone className="w-5 h-5" />
              Chiama: {SITE_CONFIG.phoneDisplay}
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Servizi;
