import { MessageCircle } from "lucide-react";
import { storeInfo } from "@/data/store-info";
import { generateDirectWhatsAppLink } from "@/lib/whatsapp";

export function CtaBanner() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
          Quer um arranjo <span className="text-primary">personalizado</span>?
        </h2>
        <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
          Entre em contato pelo WhatsApp e nossa equipe criará algo especial
          para você. Orçamento sem compromisso!
        </p>
        <a
          href={generateDirectWhatsAppLink(storeInfo.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center mt-8 h-12 px-8 text-base gap-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 font-medium transition-colors"
        >
          <MessageCircle className="h-5 w-5" />
          Solicitar Orçamento
        </a>
      </div>
    </section>
  );
}
