import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import { constructMetadata, generatePersonSchema, generateWebSiteSchema } from "@/lib/seo";
import { getContactPageData } from "@/lib/contact-store";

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
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Manrope:wght@300;400;500;600;700&display=swap"
        />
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
