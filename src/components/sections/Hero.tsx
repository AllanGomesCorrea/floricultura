import { ArrowDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storeInfo } from "@/data/store-info";
import { generateDirectWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-background to-accent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--primary-100)_0%,_transparent_50%)]" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-success/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary mb-8">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Entregas para toda a região
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight text-foreground">
          Flores que
          <br />
          <span className="text-primary">Encantam</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Entregamos amor e carinho em cada buquê. Rosas, girassóis, orquídeas e
          arranjos exclusivos para tornar seus momentos inesquecíveis.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="h-12 px-8 text-base gap-2"
            onClick={() => {
              document
                .querySelector("#destaques")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <ArrowDown className="h-4 w-4" />
            Ver Produtos
          </Button>
          <a
            href={generateDirectWhatsAppLink(storeInfo.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-12 px-8 text-base gap-2 rounded-lg border border-border bg-background hover:bg-muted font-medium transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Fale Conosco
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto">
          {[
            { value: "10+", label: "Anos de experiência" },
            { value: "5.000+", label: "Entregas realizadas" },
            { value: "10", label: "Bairros atendidos" },
            { value: "4.9", label: "Nota no Google" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-serif font-medium text-primary">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
