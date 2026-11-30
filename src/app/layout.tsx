import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { DemoStrip, Footer } from "@/components/SiteChrome";
import { Toaster } from "@/components/Toaster";
import { t } from "@/i18n/uz";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${t.site.name} — ${t.site.tagline.toLowerCase()}`, template: `%s · ${t.site.name}` },
  description: t.site.description,
  openGraph: { siteName: t.site.name, locale: "uz_UZ", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#B4512E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${archivo.variable} ${manrope.variable}`}>
      <body>
        <DemoStrip />
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
