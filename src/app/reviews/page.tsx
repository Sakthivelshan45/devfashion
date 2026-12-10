import ReviewsPage from "@/components/reviews";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read what our customers say about Dev Fashion boutique: handcrafted bridal blouses, Aari embroidery and perfect-fit tailoring.",
  keywords: ["Dev Fashion customer reviews", "bridal blouse reviews", "boutique customer testimonials"],
  alternates: {
    canonical: "https://reviews.devfashion.in/",
  },
  openGraph: {
    title: "Customer Reviews | Dev Fashion",
    description:
      "Read what our customers say about Dev Fashion boutique: handcrafted bridal blouses, Aari embroidery and perfect-fit tailoring.",
    url: "https://reviews.devfashion.in/",
    siteName: "Dev Fashion",
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return <ReviewsPage />;
}