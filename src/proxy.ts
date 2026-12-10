import { NextResponse, type NextRequest } from "next/server";

const subdomainRoutes: Record<string, string> = {
  "about.devfashion.in": "/about",
  "classes.devfashion.in": "/classes",
  "services.devfashion.in": "/services",
  "jewelry.devfashion.in": "/jewelry",
  "gallery.devfashion.in": "/gallery",
  "contact.devfashion.in": "/contact",
  "reviews.devfashion.in": "/reviews",
};

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/") {
    return NextResponse.next();
  }

  const forwardedHost =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("x-vercel-forwarded-host");
  const rawHostname =
    forwardedHost ??
    request.headers.get("host") ??
    request.nextUrl.hostname;
  const hostname = rawHostname
    .split(",")[0]
    .trim()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .replace(/:\d+$/, "")
    .toLowerCase();

  const destinationPath = subdomainRoutes[hostname];
  if (!destinationPath) {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.pathname = destinationPath;
  return NextResponse.rewrite(destination);
}

export const config = {
  matcher: "/",
};
