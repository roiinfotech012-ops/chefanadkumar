import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/api/uploads/"],
      disallow: ["/api/admin/", "/api/contact", "/admin"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
