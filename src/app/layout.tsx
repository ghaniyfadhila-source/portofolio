import type { Metadata } from "next";
import { Archivo, Noto_Sans_Mono, Playfair_Display } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site, tagline } from "@/data/profile";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-playfair",
  display: "swap",
});
const mono = Noto_Sans_Mono({ subsets: ["latin"], variable: "--font-noto-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: tagline, template: "%s — Ghaniy Fadhil Altaf" },
  description:
    "Portofolio Ghaniy Fadhil Altaf, full-stack web developer dan IoT, siswa PPLG SMKN 9 Semarang. Enam proyek dengan studi kasus, prestasi, sertifikat, dan keahlian.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: site.name,
    title: tagline,
    description: "Proyek web dan IoT, prestasi, sertifikat, dan keahlian Ghaniy Fadhil Altaf.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: tagline,
    description: "Proyek web dan IoT, prestasi, sertifikat, dan keahlian Ghaniy Fadhil Altaf.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${archivo.variable} ${playfair.variable} ${mono.variable}`}>
      <body className="min-h-dvh bg-canvas font-sans text-text">
        <a
          href="#konten"
          className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-3 focus:text-on-ink"
        >
          Lompat ke konten utama
        </a>
        <SiteHeader />
        <main id="konten">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
