import type { Metadata } from "next";
import { Great_Vibes, Outfit, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const script = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const display = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Osteria Preá | Restaurante & Armazém · Preá, CE",
  description:
    "Osteria Preá — ristorante italiano, pizza e armazém na Praia do Preá. Cardápio no site, pedidos e reservas pelo WhatsApp.",
  icons: {
    icon: "/brand/logo.png",
  },
  openGraph: {
    title: "Osteria Preá",
    description:
      "Restaurante & Armazém na Praia do Preá (Cruz/CE). Cardápio no site e WhatsApp.",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/brand/logo.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${script.variable} ${display.variable} ${body.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
