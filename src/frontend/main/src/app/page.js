import AboutUsSection from "@/components/home/AboutUsSection";
import BlogsSection from "@/components/home/BlogsSection";
import FeaturedProductsSection from "@/components/home/FeaturedProductsSection";
import Hero3DSection from "@/components/home/Hero3DSection";
import ImageBannerSection from "@/components/home/ImageBannerSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import ShopByCategorySection from "@/components/home/ShopByCategorySection";
import VideoBannerSection from "@/components/home/VideoBannerSection";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

export const metadata = {
  title: {
    absolute: "Green Fibre | Eco-Friendly Kitchenware & Planters India",
  },
  description:
    "Shop eco-friendly kitchenware, rice husk planters, drinkware & sustainable home essentials crafted in India by Green Fibre. Durable, BPA-free & food-safe.",
  alternates: alternatesFor("/"),
  openGraph: {
    title: "Green Fibre | Eco-Friendly Kitchenware & Planters India",
    description:
      "Shop eco-friendly kitchenware, rice husk planters, drinkware & sustainable home essentials crafted in India by Green Fibre.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/greenfiber-logo.png",
        width: 1200,
        height: 630,
        alt: "Green Fibre Eco-Friendly Kitchenware and Planters India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Green Fibre | Eco-Friendly Kitchenware & Planters India",
    description:
      "Shop eco-friendly kitchenware, rice husk planters, drinkware & sustainable home essentials crafted in India by Green Fibre.",
    images: ["/greenfiber-logo.png"],
  },
};

export default function Home() {
  return (
    <>
      <Hero3DSection />
      <ShopByCategorySection />
      <AboutUsSection />
      <FeaturedProductsSection />
      <VideoBannerSection />
      <ReviewsSection />
      <BlogsSection />
    </>
  );
}
