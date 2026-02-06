import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <div>
                <p className="font-semibold text-background leading-tight">{SITE_CONFIG.name}</p>
                <p className="text-xs text-background/60">{SITE_CONFIG.category}</p>
              </div>
            </div>
            <p className="text-background/70 text-sm max-w-md mb-6">
              Professionalità, competenza e attenzione al paziente sono i valori che ci guidano ogni giorno nel nostro lavoro.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Contatti</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  {SITE_CONFIG.address}<br />
                  {SITE_CONFIG.cap} {SITE_CONFIG.city} ({SITE_CONFIG.province})
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-primary transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Link Utili</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/servizi" className="hover:text-primary transition-colors">Servizi</Link>
              </li>
              <li>
                <Link to="/contatti" className="hover:text-primary transition-colors">Contatti</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/cookie" className="hover:text-primary transition-colors">Cookie Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-background/20 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
          <p>© {currentYear} {SITE_CONFIG.name}. Tutti i diritti riservati.</p>
          <p>P.IVA: {SITE_CONFIG.partitaIva}</p>
        </div>
      </div>
    </footer>
  );
}
