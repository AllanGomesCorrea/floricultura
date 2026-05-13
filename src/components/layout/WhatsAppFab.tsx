"use client";

import { MessageCircle } from "lucide-react";
import { storeInfo } from "@/data/store-info";
import { generateDirectWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFab() {
  return (
    <a
      href={generateDirectWhatsAppLink(storeInfo.whatsappNumber)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20BD5A] transition-all hover:scale-105 active:scale-95"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
