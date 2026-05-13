import type { CartItem } from "@/types";
import { formatCurrency } from "./format";

export function generateWhatsAppMessage(
  items: CartItem[],
  total: number
): string {
  const header = "*Novo Pedido - Floricultura Botânica*\n\n";

  const itemsList = items
    .map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} — ${formatCurrency(item.product.price * item.quantity)}`
    )
    .join("\n");

  const footer = `\n\n*Total: ${formatCurrency(total)}*\n\nOlá! Gostaria de fazer este pedido. 😊`;

  return header + itemsList + footer;
}

export function generateWhatsAppLink(phone: string, message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

export function generateDirectWhatsAppLink(phone: string): string {
  const message = encodeURIComponent(
    "Olá! Gostaria de saber mais sobre os produtos da floricultura."
  );
  return `https://wa.me/${phone}?text=${message}`;
}
