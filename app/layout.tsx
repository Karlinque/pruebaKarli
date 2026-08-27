import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Cuidarte, sin extremos | Nutrición y bienestar",
  description: "Información sencilla e informada sobre nutrición, bienestar y autocuidado para ayudarte a cuidarte sin extremos.",
  keywords: ["nutrición", "bienestar", "autocuidado", "salud", "hábitos saludables"],
  openGraph: {
    title: "Cuidarte, sin extremos",
    description: "Información que te ayuda a cuidarte, sin extremos.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${sans.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
