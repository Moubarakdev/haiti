import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayiti Histoire — Découvrez l'Histoire d'Haïti",
  description: "Plateforme immersive et interactive pour découvrir l'histoire fascinante d'Haïti à travers une narration IA personnalisée, des visuels immersifs et des parcours thématiques.",
  keywords: ["Haïti", "Histoire", "Révolution", "Toussaint Louverture", "Dessalines", "Culture haïtienne", "Caribbean history"],
  authors: [{ name: "Ayiti Histoire Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Ayiti Histoire — L'Histoire d'Haïti Racontée par l'IA",
    description: "Découvrez les liens qui vous relient à Haïti à travers une narration IA personnalisée.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
