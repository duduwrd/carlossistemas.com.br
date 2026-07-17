import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Fraunces,
  Instrument_Sans,
  JetBrains_Mono,
  Jost,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

// Fontes da demo Studio Sereno (design do operador — identidade própria do mock)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carlossistemas.com.br"),
  title: "Carlos Sistemas — sites e sistemas para negócios de saúde",
  description:
    "Veja o site do seu negócio pronto antes de pagar qualquer coisa. Sites e sistemas sob medida para academias, estúdios e clínicas.",
  openGraph: {
    title: "Veja o site do seu negócio pronto — antes de pagar qualquer coisa",
    description:
      "Sites e sistemas sob medida para academias, estúdios e clínicas — feitos por quem é da área da saúde. Pindamonhangaba — SP.",
    url: "https://carlossistemas.com.br",
    siteName: "Carlos Sistemas",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veja o site do seu negócio pronto — antes de pagar qualquer coisa",
    description:
      "Sites e sistemas sob medida para academias, estúdios e clínicas.",
    images: ["/og.jpg"],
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
      className={`${space.variable} ${jbmono.variable} ${fraunces.variable} ${instrument.variable} ${cormorant.variable} ${jost.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
