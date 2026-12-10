import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Book a Consultation",
  description:
    "Contact Dev Fashion in Coimbatore to book a bridal blouse, tailoring, or boutique consultation.",
  keywords: [
    "contact Dev Fashion Coimbatore",
    "bridal blouse consultation",
    "book boutique appointment",
    "tailoring consultation",
  ],
  alternates: {
    canonical: "https://contact.devfashion.in/",
  },
  openGraph: {
    title: "Contact & Book a Consultation | Dev Fashion",
    description:
      "Contact Dev Fashion in Coimbatore to book a bridal blouse, tailoring, or boutique consultation.",
    url: "https://contact.devfashion.in/",
    siteName: "Dev Fashion",
    locale: "en_US",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
