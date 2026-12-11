import { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://www.chefanandkumar.com"
).replace(/\/+$/, "");

export function resolveRequestOrigin(headersList?: {
  get(name: string): string | null;
} | null): string {
  if (!headersList) return SITE_URL;
  const forwardedHost = headersList
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const host = forwardedHost || headersList.get("host")?.split(",")[0]?.trim();
  if (!host) return SITE_URL;
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const forwardedProto = headersList
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const proto = forwardedProto || (isLocal ? "http" : "https");
  return `${proto}://${host}`;
}

export function resolveAbsoluteUrl(pathOrUrl: string, baseOrigin = SITE_URL): string {
  const clean = pathOrUrl.trim();
  if (!clean) return `${baseOrigin.replace(/\/+$/, "")}/images/original/chef/about2.jpg`;
  if (/^https?:\/\//i.test(clean)) return clean;
  const normalizedBase = baseOrigin.replace(/\/+$/, "");
  const normalizedPath = clean.startsWith("/") ? clean : `/${clean}`;
  return `${normalizedBase}${normalizedPath}`;
}

interface MetadataProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  origin?: string;
}

export function constructMetadata({
  title = "Executive Chef Anand Kumar | Culinary Visionary & Hospitality Leader",
  description = "Official website of Executive Chef Anand Kumar — International Culinary Leader, Luxury Hospitality Consultant, and Founder of ForkTheory.",
  path = "",
  image = "/images/original/chef/about2.jpg",
  imageAlt,
  type = "website",
  publishedTime,
  origin,
}: MetadataProps = {}): Metadata {
  const baseOrigin = (origin || SITE_URL).replace(/\/+$/, "");
  const url = `${baseOrigin}${path}`;
  const absoluteImageUrl = resolveAbsoluteUrl(image, baseOrigin);
  const resolvedAlt = imageAlt || title;

  return {
    title: {
      default: title,
      template: "%s | Chef Anand Kumar",
    },
    description,
    metadataBase: new URL(baseOrigin),
    icons: {
      icon: [
        { url: "/favicon.ico?v=2", sizes: "any" },
        { url: "/favicon-32x32.png?v=2", type: "image/png", sizes: "32x32" },
      ],
      shortcut: "/favicon.ico?v=2",
      apple: "/apple-touch-icon.png?v=2",
    },
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Chef Anand Kumar",
      images: [
        {
          url: absoluteImageUrl,
          ...(absoluteImageUrl.startsWith("https://")
            ? { secureUrl: absoluteImageUrl }
            : {}),
          width: 1200,
          height: 630,
          alt: resolvedAlt,
        },
      ],
      locale: "en_US",
      type,
      ...(type === "article" && publishedTime
        ? {
            publishedTime,
            authors: ["Executive Chef Anand Kumar"],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImageUrl],
      creator: "@chefanandkumar",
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
}

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Anand Kumar",
    jobTitle: "Executive Chef & Luxury Hospitality Consultant",
    url: SITE_URL,
    image: `${SITE_URL}/images/original/chef/about2.jpg`,
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Institute of Hotel Management, Catering Technology & Applied Nutrition, Kolkata",
    },
    knowsAbout: [
      "Culinary Arts",
      "Haute Cuisine",
      "Luxury Hospitality",
      "Menu Engineering",
      "Kitchen Architectural Design",
      "Restaurant Strategy & ForkTheory",
      "Five-Star Hotel Operations",
    ],
    worksFor: {
      "@type": "Organization",
      name: "The George Hotel, Lagos",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500084",
      addressCountry: "IN",
    },
    telephone: "+91 9703712340",
    email: "anand_hotel@yahoo.com",
    sameAs: [
      `${SITE_URL}/blog`,
    ],
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Chef Anand Kumar",
    url: SITE_URL,
    description: "Official portfolio, culinary philosophy, career timeline, and consulting services of Executive Chef Anand Kumar.",
    publisher: {
      "@type": "Person",
      name: "Anand Kumar",
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
