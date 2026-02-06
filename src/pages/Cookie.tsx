import { Layout } from "@/components/layout/Layout";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { useEffect } from "react";

const Cookie = () => {
  useEffect(() => {
    document.title = `Cookie Policy | ${SITE_CONFIG.name}`;
  }, []);

  return (
    <Layout>
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Cookie Policy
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
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Cosa sono i Cookie</h2>
                <p className="text-muted-foreground">
                  I cookie sono piccoli file di testo che i siti web visitati inviano al browser dell'utente, dove vengono memorizzati per essere poi ritrasmessi agli stessi siti alla visita successiva.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Cookie Utilizzati da Questo Sito</h2>
                <p className="text-muted-foreground">
                  Questo sito web <strong>non utilizza cookie di profilazione, cookie analitici o cookie di terze parti</strong>. 
                </p>
                <p className="text-muted-foreground mt-4">
                  Potrebbero essere utilizzati esclusivamente cookie tecnici strettamente necessari al funzionamento del sito, per i quali non è richiesto il consenso dell'utente ai sensi dell'art. 122 del Codice Privacy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Cookie Tecnici</h2>
                <p className="text-muted-foreground">
                  I cookie tecnici sono quelli utilizzati al solo fine di effettuare la trasmissione di una comunicazione su una rete di comunicazione elettronica, o nella misura strettamente necessaria al fornitore di un servizio della società dell'informazione esplicitamente richiesto dall'abbonato o dall'utente a erogare tale servizio.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Servizi di Terze Parti</h2>
                <p className="text-muted-foreground">
                  Questo sito non integra servizi di terze parti che possano installare cookie sul dispositivo dell'utente. Non sono presenti:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Google Analytics o altri strumenti di analisi</li>
                  <li>Plugin social (Facebook, Instagram, ecc.)</li>
                  <li>Mappe incorporate (Google Maps, ecc.)</li>
                  <li>Sistemi di tracciamento pubblicitario</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Gestione dei Cookie</h2>
                <p className="text-muted-foreground">
                  L'utente può gestire le preferenze relative ai cookie direttamente all'interno del proprio browser. Tuttavia, dato che questo sito non utilizza cookie di profilazione, non è necessaria alcuna azione da parte dell'utente.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Contatti</h2>
                <p className="text-muted-foreground">
                  Per qualsiasi informazione relativa alla presente Cookie Policy, è possibile contattare il Titolare del sito al numero {SITE_CONFIG.phoneDisplay}.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Cookie;
