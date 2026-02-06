import { Layout } from "@/components/layout/Layout";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { useEffect } from "react";

const Privacy = () => {
  useEffect(() => {
    document.title = `Privacy Policy | ${SITE_CONFIG.name}`;
  }, []);

  return (
    <Layout>
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Ultimo aggiornamento: Febbraio 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl prose prose-lg">
            <article className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Titolare del Trattamento</h2>
                <p className="text-muted-foreground">
                  Il Titolare del trattamento dei dati personali è {SITE_CONFIG.name}, con sede in {SITE_CONFIG.address}, {SITE_CONFIG.cap} {SITE_CONFIG.city} ({SITE_CONFIG.province}), P.IVA {SITE_CONFIG.partitaIva}.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Tipologie di Dati Raccolti</h2>
                <p className="text-muted-foreground">
                  Questo sito web non raccoglie dati personali degli utenti attraverso form, cookie di profilazione o strumenti di tracciamento. L'unico dato eventualmente trattato è l'indirizzo IP, nei limiti strettamente necessari al funzionamento tecnico del sito e alla sicurezza informatica.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Finalità del Trattamento</h2>
                <p className="text-muted-foreground">
                  Il sito ha finalità esclusivamente informative. Non vengono effettuate attività di marketing, profilazione o invio di comunicazioni commerciali.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Base Giuridica del Trattamento</h2>
                <p className="text-muted-foreground">
                  Il trattamento dei dati è basato sul legittimo interesse del Titolare a fornire informazioni sulla propria attività professionale, nel rispetto dei diritti e delle libertà fondamentali degli interessati.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Comunicazione e Diffusione dei Dati</h2>
                <p className="text-muted-foreground">
                  I dati non vengono comunicati a terzi né diffusi. Non sono presenti servizi di terze parti che possano raccogliere dati degli utenti (analytics, social plugin, ecc.).
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Diritti degli Interessati</h2>
                <p className="text-muted-foreground">
                  Ai sensi degli artt. 15-22 del GDPR, gli interessati hanno diritto di accesso, rettifica, cancellazione, limitazione del trattamento, portabilità dei dati e opposizione. Per esercitare tali diritti, è possibile contattare il Titolare al numero {SITE_CONFIG.phoneDisplay}.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Modifiche alla Privacy Policy</h2>
                <p className="text-muted-foreground">
                  Il Titolare si riserva il diritto di modificare la presente Privacy Policy in qualsiasi momento, dandone informazione agli utenti mediante pubblicazione sulla presente pagina.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
