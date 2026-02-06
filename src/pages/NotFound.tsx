import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { useEffect } from "react";

const NotFound = () => {
  useEffect(() => {
    document.title = "Pagina non trovata | Studio Medico Parioli";
  }, []);

  return (
    <Layout>
      <section className="py-24 lg:py-32 bg-muted min-h-[60vh] flex items-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl lg:text-8xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl lg:text-3xl font-semibold text-foreground mb-4">
            Pagina non trovata
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
            La pagina che stai cercando non esiste o è stata spostata.
          </p>
          <Button variant="cta" size="lg" asChild>
            <a href="/">
              <Home className="w-5 h-5" />
              Torna alla Home
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
