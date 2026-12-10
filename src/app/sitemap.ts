import { headers } from "next/headers";
import type { MetadataRoute } from "next";
import { getCanonicalSiteOrigin } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getCanonicalSiteOrigin(await headers());

  if (!origin) {
    return [];
  }

  if (origin === "https://www.devfashion.in") {
    return [
      { url: `${origin}/` },
      { url: `${origin}/privacy` },
      { url: `${origin}/shipping` },
      { url: `${origin}/terms` },
    ];
  }

  return [{ url: `${origin}/` }];
}
