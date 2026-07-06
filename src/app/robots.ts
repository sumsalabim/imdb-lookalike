import type { MetadataRoute } from "next";

import { env } from "@/lib/env";

const baseUrl = env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/favorites",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
