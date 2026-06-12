import { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/articles";

/**
 * Generates /robots.txt dynamically via Next.js App Router.
 * Controls which crawlers can access which paths.
 *
 * Rules:
 * - Allow all public content to be crawled and indexed
 * - Block internal Next.js paths and API routes
 * - Reference the sitemap so Google can discover all URLs
 */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/articulos", "/articulos/"],
        disallow: ["/api/", "/_next/", "/static/"],
      },
    ],
    host: siteUrl,
  };
}
