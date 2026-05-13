import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DM_Serif_Display } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Floricultura | Flores e Presentes com Entrega",
  description:
    "Floricultura online com entrega rápida. Buquês de rosas, arranjos florais, orquídeas, cestas e presentes. Peça via WhatsApp!",
  keywords: [
    "floricultura",
    "flores",
    "buquê",
    "rosas",
    "entrega",
    "São Paulo",
  ],
  openGraph: {
    title: "Floricultura | Flores e Presentes com Entrega",
    description:
      "Buquês, arranjos e presentes com entrega rápida. Peça pelo WhatsApp!",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${dmSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
