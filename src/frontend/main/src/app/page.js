import AboutUsSection from "@/components/home/AboutUsSection";
import BlogsSection from "@/components/home/BlogsSection";
import FeaturedProductsSection from "@/components/home/FeaturedProductsSection";
import Hero3DSection from "@/components/home/Hero3DSection";
import ImageBannerSection from "@/components/home/ImageBannerSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import ShopByCategorySection from "@/components/home/ShopByCategorySection";
import VideoBannerSection from "@/components/home/VideoBannerSection";
import { SITE_NAME, SITE_URL, alternatesFor, getApiBase } from "@/lib/seo";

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

async function getHomeData() {
  const api = getApiBase();
  let initialFeatured = null;
  let initialCategories = null;

  try {
    const pRes = await fetch(`${api}/product?isFeatured=true&limit=8`, {
      next: { revalidate: 120 },
    });
    if (pRes.ok) {
      const pData = await pRes.json();
      let prods = Array.isArray(pData?.products) ? pData.products : [];
      if (prods.length === 0) {
        const allRes = await fetch(`${api}/product?limit=8`, {
          next: { revalidate: 120 },
        });
        if (allRes.ok) {
          const allData = await allRes.json();
          prods = Array.isArray(allData?.products) ? allData.products : [];
        }
      }
      initialFeatured = prods;
    }
  } catch {
    initialFeatured = null;
  }

  try {
    const cRes = await fetch(`${api}/categories`, {
      next: { revalidate: 300 },
    });
    if (cRes.ok) {
      const cData = await cRes.json();
      initialCategories = Array.isArray(cData?.categories)
        ? cData.categories
        : [];
    }
  } catch {
    initialCategories = null;
  }

  return { initialFeatured, initialCategories };
}

export default async function Home() {
  const { initialFeatured, initialCategories } = await getHomeData();

  return (
    <>
      <Hero3DSection />
      <ShopByCategorySection initialCategories={initialCategories} />
      <AboutUsSection />
      <FeaturedProductsSection initialProducts={initialFeatured} />
      <VideoBannerSection />
      <ReviewsSection />
      <BlogsSection />
    </>
  );
}
