import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boutique Services",
  description:
    "Discover Dev Fashion's bridal wear, custom blouse stitching, tailoring, and boutique services.",
  keywords: [
    "bridal blouse stitching",
    "custom blouse design Coimbatore",
    "bridal wear design",
    "boutique tailoring services",
  ],
  alternates: {
    canonical: "https://services.devfashion.in/",
  },
  openGraph: {
    title: "Boutique Services | Dev Fashion",
    description:
      "Discover Dev Fashion's bridal wear, custom blouse stitching, tailoring, and boutique services.",
    url: "https://services.devfashion.in/",
    siteName: "Dev Fashion",
    locale: "en_US",
    type: "website",
  },
};

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
