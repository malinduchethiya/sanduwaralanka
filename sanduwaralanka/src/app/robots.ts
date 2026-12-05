import { MetadataRoute } from "next";
import { businessConfig } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://sanduwaralanka.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/private/", "/admin/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}