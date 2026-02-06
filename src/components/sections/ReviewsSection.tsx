import { SITE_CONFIG } from "@/lib/siteConfig";
import { Star, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReviewsSection() {
  const averageRating = 4.8;

  return (
    <section className="py-16 lg:py-24 bg-background" id="recensioni">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          <span className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
            Recensioni
          </span>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Valutazioni dei pazienti
          </h2>

          <p className="text-lg text-muted-foreground mb-8">
            I nostri pazienti apprezzano professionalità e attenzione.
          </p>

          <div className="flex justify-center gap-2 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-8 h-8 fill-primary text-primary"
              />
            ))}
          </div>

          <p className="text-2xl font-semibold text-foreground mb-6">
            Valutazione media: {averageRating} su 5
          </p>

          <p className="text-muted-foreground mb-10">
            Scopri cosa pensano di noi i pazienti che si sono affidati alle nostre cure.
          </p>

          <Button variant="cta" size="lg" asChild>
            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consulta le recensioni su Google
              <ExternalLink className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
