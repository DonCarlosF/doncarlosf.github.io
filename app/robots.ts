import type { MetadataRoute } from "next";
import { siteUrl, allowIndexing } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  // Staging: block all crawlers until NEXT_PUBLIC_SITE_URL names the real domain.
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
