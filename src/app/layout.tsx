import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import { constructMetadata, generatePersonSchema, generateWebSiteSchema } from "@/lib/seo";
import { getContactPageData } from "@/lib/contact-store";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = constructMetadata();

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = generatePersonSchema();
  const webSiteJsonLd = generateWebSiteSchema();
  const contactPageData = await getContactPageData();

  return (
    <html lang="en" className={`dark ${cormorant.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
      </head>
      <body className="bg-obsidian text-ivory-light font-sans antialiased selection:bg-gold selection:text-obsidian flex flex-col min-h-screen">
        <SiteChrome contact={contactPageData.contact}>{children}</SiteChrome>
      </body>
    </html>
  );
}
