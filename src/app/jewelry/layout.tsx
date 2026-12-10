import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jewellery Rentals",
  description:
    "Browse Dev Fashion's traditional jewellery rental collection for bridal and special occasions.",
  keywords: [
    "bridal jewellery rental Coimbatore",
    "traditional jewellery rental",
    "South Indian bridal jewellery",
  ],
  alternates: {
    canonical: "https://jewelry.devfashion.in/",
  },
  openGraph: {
    title: "Jewellery Rentals | Dev Fashion",
    description:
      "Browse Dev Fashion's traditional jewellery rental collection for bridal and special occasions.",
    url: "https://jewelry.devfashion.in/",
    siteName: "Dev Fashion",
    locale: "en_US",
    type: "website",
  },
};

export default function JewelryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
