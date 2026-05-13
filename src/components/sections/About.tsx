import { Flower2, Truck, Shield, Heart } from "lucide-react";

export function About() {
  return (
    <section id="sobre" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              Sobre a <span className="text-primary">Floricultura Botânica</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Há mais de 10 anos transformamos momentos em memórias com flores
              frescas e arranjos exclusivos. Nossa equipe seleciona cada flor com
              carinho, garantindo que seu presente chegue perfeito e no horário
              combinado.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Atendemos toda a região do Butantã e arredores, com entregas
              rápidas e seguras. Cada pedido é preparado com dedicação artesanal,
              porque acreditamos que flores são a forma mais bonita de dizer o
              que palavras não conseguem.
            </p>

            {/* Features */}
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                {
                  icon: Flower2,
                  title: "Flores Frescas",
                  desc: "Selecionadas diariamente",
                },
                {
                  icon: Truck,
                  title: "Entrega Rápida",
                  desc: "No mesmo dia*",
                },
                {
                  icon: Shield,
                  title: "Garantia",
                  desc: "Satisfação ou troca",
                },
                {
                  icon: Heart,
                  title: "Com Carinho",
                  desc: "Preparação artesanal",
                },
              ].map((feature) => (
                <div key={feature.title} className="flex items-start gap-3">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{feature.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-primary/10 via-success/5 to-accent overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <Flower2 className="h-24 w-24 text-primary/20 mx-auto mb-6" />
                  <p className="text-lg font-serif text-foreground/40">
                    Floricultura Botânica
                  </p>
                  <p className="text-sm text-muted-foreground/40 mt-2">
                    Desde 2015
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl bg-primary/10 -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl bg-success/10 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
