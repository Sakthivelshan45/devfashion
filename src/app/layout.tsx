import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.devfashion.in"),
  title: {
    default: "Dev Fashion | Official South Indian Bridal Couture & Boutique Atelier",
    template: "%s | Dev Fashion Boutique"
  },
  alternates: {
    canonical: "https://www.devfashion.in/",
  },
  description: "Dev Fashion is a premier South Indian bridal couture house, custom blouse designer, and boutique atelier based in Gandhipuram, Coimbatore. Specializing in Aari work, Maggam embroidery, designer saree blouses, and jewellery rentals.",
  keywords: ["Dev Fashion", "Bridal Blouse Designer", "Coimbatore Boutique", "Custom Blouse Stitching", "Aari Work Classes", "Jewellery Rental", "Gandhipuram Tailoring"],
  authors: [{ name: "Dev Fashion Team" }],
  icons: {
    icon: [
      { url: "/icon.png" },
      { url: "/logo.jpg", type: "image/jpeg" }
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Dev Fashion | South Indian Bridal Couture & Boutique Atelier",
    description: "South Indian bridal blouse designing, Aari embroidery, custom stitching & jewellery rentals in Coimbatore.",
    url: "https://www.devfashion.in/",
    siteName: "Dev Fashion",
    locale: "en_US",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.devfashion.in/#organization",
      name: "Dev Fashion",
      url: "https://www.devfashion.in/",
      logo: "https://www.devfashion.in/logo.jpg",
      email: "contact@devfashion.com",
      telephone: "+918098558923",
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.devfashion.in/#localbusiness",
      name: "Dev Fashion",
      url: "https://www.devfashion.in/",
      image: "https://www.devfashion.in/logo.jpg",
      telephone: "+918098558923",
      email: "contact@devfashion.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "No. 37, 9th Street, Tatabad, Gandhipuram",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        postalCode: "641012",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.0211,
        longitude: 76.9614,
      },
      parentOrganization: {
        "@id": "https://www.devfashion.in/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#141312] font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
