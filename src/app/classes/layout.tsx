import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aari Work & Tailoring Classes",
  description:
    "Explore Dev Fashion's Aari embroidery and tailoring classes in Coimbatore.",
  keywords: [
    "Aari work classes Coimbatore",
    "tailoring classes",
    "blouse stitching course",
    "fashion design training",
  ],
  alternates: {
    canonical: "https://classes.devfashion.in/",
  },
  openGraph: {
    title: "Aari Work & Tailoring Classes | Dev Fashion",
    description:
      "Explore Dev Fashion's Aari embroidery and tailoring classes in Coimbatore.",
    url: "https://classes.devfashion.in/",
    siteName: "Dev Fashion",
    locale: "en_US",
    type: "website",
  },
};

export default function ClassesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
