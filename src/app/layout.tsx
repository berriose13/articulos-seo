import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "ArticulosSEO — Contenido que posiciona",
    template: "%s | ArticulosSEO",
  },
  description:
    "Artículos técnicos sobre Next.js, React, SEO y rendimiento web. Aprende a construir sitios que Google ama rastrear.",
  keywords: ["Next.js", "React", "SEO", "Core Web Vitals", "TypeScript", "rendimiento web"],
  authors: [{ name: "ArticulosSEO" }],
  creator: "ArticulosSEO",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "ArticulosSEO",
    title: "ArticulosSEO — Contenido que posiciona",
    description:
      "Artículos técnicos sobre Next.js, React, SEO y rendimiento web.",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "ArticulosSEO — Contenido que posiciona",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArticulosSEO — Contenido que posiciona",
    description:
      "Artículos técnicos sobre Next.js, React, SEO y rendimiento web.",
    images: ["/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${merriweather.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
