import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AS.Finca Raíz — Inversión Colectiva Inmobiliaria",
  description:
    "Invierte en finca raíz desde $1M. Plataforma 100% digital de inversión colectiva inmobiliaria en Colombia.",
  keywords: "inversión inmobiliaria, finca raíz, crowdfunding inmobiliario, Colombia, Villavicencio",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body className="bg-night text-white antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
