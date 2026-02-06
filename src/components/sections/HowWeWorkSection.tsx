import { HOW_WE_WORK } from "@/lib/siteConfig";
import studioImage from "@/assets/studio.jpg";

export function HowWeWorkSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted" id="come-lavoriamo">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-fade-in">
            <span className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
              Lo Studio
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Come lavoriamo
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Ti accompagniamo in ogni fase del percorso di cura, dalla prenotazione al follow-up, 
              con attenzione e professionalità.
            </p>

            <div className="space-y-6">
              {HOW_WE_WORK.map((item, index) => (
                <div
                  key={item.step}
                  className={`flex gap-4 animate-slide-up animate-delay-${(index + 1) * 100}`}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-in animate-delay-300">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl"></div>
              <img
                src={studioImage}
                alt="Sala visite dello Studio Medico Parioli con attrezzature mediche moderne"
                className="relative w-full h-auto rounded-2xl shadow-soft object-cover aspect-square"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
