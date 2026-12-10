const siteOrigins: Record<string, string> = {
  "devfashion.in": "https://www.devfashion.in",
  "www.devfashion.in": "https://www.devfashion.in",
  "about.devfashion.in": "https://about.devfashion.in",
  "classes.devfashion.in": "https://classes.devfashion.in",
  "services.devfashion.in": "https://services.devfashion.in",
  "jewelry.devfashion.in": "https://jewelry.devfashion.in",
  "gallery.devfashion.in": "https://gallery.devfashion.in",
  "contact.devfashion.in": "https://contact.devfashion.in",
  "reviews.devfashion.in": "https://reviews.devfashion.in",
};

export function getCanonicalSiteOrigin(requestHeaders: Headers): string | null {
  const forwardedHost =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("x-vercel-forwarded-host");
  const hostname = (
    forwardedHost ??
    requestHeaders.get("host") ??
    ""
  )
    .split(",")[0]
    .trim()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .replace(/:\d+$/, "")
    .toLowerCase();

  return siteOrigins[hostname] ?? null;
}
