import ProductStagingClient from "@/components/reviews/ProductStagingClient";

export const metadata = {
  title: "Product Review Staging Preview",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5500/api";
const API_URL = rawApiUrl.replace(/\/+$/, "").endsWith("/api")
  ? rawApiUrl.replace(/\/+$/, "")
  : `${rawApiUrl.replace(/\/+$/, "")}/api`;

async function getProduct(slug) {
  try {
    const res = await fetch(`${API_URL}/product/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.product || null;
  } catch {
    return null;
  }
}

export default async function ReviewStagingProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  return <ProductStagingClient slug={slug} initialProduct={product} />;
}

