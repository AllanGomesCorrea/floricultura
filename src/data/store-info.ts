import type { StoreInfo, Testimonial } from "@/types";

export const storeInfo: StoreInfo = {
  name: "Floricultura Botânica",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511999999999",
  phone: process.env.NEXT_PUBLIC_PHONE || "(11) 3999-9999",
  address: "Rua das Flores, 123",
  neighborhood: "Butantã",
  city: "São Paulo",
  state: "SP",
  workingHours: {
    weekdays: "08:00 - 18:00",
    saturday: "08:00 - 14:00",
    sunday: "Fechado",
  },
  socialMedia: {
    instagram: "https://instagram.com/floriculturabotanica",
    facebook: "https://facebook.com/floriculturabotanica",
  },
  deliveryAreas: [
    "Butantã",
    "Pinheiros",
    "Morumbi",
    "Lapa",
    "Itaim Bibi",
    "Vila Madalena",
    "Perdizes",
    "Alto de Pinheiros",
    "Cidade Universitária",
    "Jaguaré",
  ],
  deliveryFee: "Grátis para pedidos acima de R$ 150,00",
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Maria Silva",
    rating: 5,
    text: "Flores lindíssimas! Chegaram frescas e no horário combinado. Minha mãe amou o buquê de rosas. Com certeza comprarei novamente!",
    date: "2026-04-15",
  },
  {
    id: "2",
    name: "Carlos Oliveira",
    rating: 5,
    text: "Surpreendi minha esposa no aniversário de casamento. O arranjo ficou maravilhoso e o atendimento pelo WhatsApp foi super rápido.",
    date: "2026-03-22",
  },
  {
    id: "3",
    name: "Ana Beatriz",
    rating: 5,
    text: "Encomendei uma cesta de café da manhã e superou todas as expectativas. Produtos frescos e de qualidade, embalagem impecável!",
    date: "2026-04-08",
  },
  {
    id: "4",
    name: "Roberto Santos",
    rating: 4,
    text: "Ótimas orquídeas! A planta chegou saudável e bem embalada. Recomendo para quem busca qualidade e bom preço.",
    date: "2026-02-14",
  },
  {
    id: "5",
    name: "Fernanda Costa",
    rating: 5,
    text: "A melhor floricultura da região! Sempre peço arranjos para decorar meus eventos e nunca me decepcionam. Flores sempre frescas!",
    date: "2026-05-01",
  },
];
