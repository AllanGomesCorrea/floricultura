import { Truck, MapPin, Clock, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { storeInfo } from "@/data/store-info";

const deliveryFeatures = [
  {
    icon: Truck,
    title: "Entrega Rápida",
    description:
      "Entregas no mesmo dia para pedidos realizados até as 14h. Cuidado especial com cada embalagem.",
  },
  {
    icon: MapPin,
    title: "Área de Cobertura",
    description: `Atendemos ${storeInfo.deliveryAreas.slice(0, 5).join(", ")} e mais ${storeInfo.deliveryAreas.length - 5} bairros da região.`,
  },
  {
    icon: Clock,
    title: "Horário de Atendimento",
    description: `Seg-Sex: ${storeInfo.workingHours.weekdays} | Sáb: ${storeInfo.workingHours.saturday}`,
  },
  {
    icon: CreditCard,
    title: "Formas de Pagamento",
    description:
      "PIX, cartão de crédito/débito e transferência bancária. Pagamento combinar pelo WhatsApp.",
  },
];

export function Delivery() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
            Entrega & Atendimento
          </h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            {storeInfo.deliveryFee}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deliveryFeatures.map((feature) => (
            <Card
              key={feature.title}
              className="border-border/50 hover:shadow-md transition-shadow"
            >
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-medium text-sm mb-2">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
